"""Controle de saídas e diferenças das bases institucionais, sem dados de pacientes."""
from contextlib import contextmanager
from datetime import datetime
import hashlib
import json
from pathlib import Path

ARQUIVOS = ('rede-metadata.json', 'campanhas.json', 'calendario.json',
            'atualizacao.json', 'historico-atualizacoes.json', 'fontes/amostra-rede.json')


def saidas(root):
    raiz = Path(root).resolve()
    dados = raiz / 'data'
    if dados.resolve().parent != raiz or (dados / 'rede').is_symlink():
        raise ValueError('Saídas de atualização fora da pasta de dados do projeto.')
    caminhos = [dados / nome for nome in ARQUIVOS]
    caminhos.extend((dados / 'rede').glob('*.mani'))
    if any(p.is_symlink() or not p.resolve().is_relative_to(dados.resolve()) for p in caminhos):
        raise ValueError('A atualização não aceita saídas simbólicas.')
    return caminhos


@contextmanager
def preservar_base(root):
    """Restaura bytes anteriores e remove somente saídas novas se houver exceção.

    A publicação permanece responsabilidade do Git/CI após todas as validações.
    Interrupções que não executam Python (por exemplo SIGKILL) não são recuperadas
    por este contexto; nunca há commit automático de uma execução incompleta.
    """
    copias = {p: p.read_bytes() if p.exists() else None for p in saidas(root)}
    try:
        yield
    except BaseException:
        for caminho in set(saidas(root)) | set(copias):
            anterior = copias.get(caminho)
            if anterior is None:
                caminho.unlink(missing_ok=True)
            else:
                caminho.write_bytes(anterior)
        raise


def resumo_rede(root):
    resumo = {}
    for caminho in sorted((Path(root) / 'data/rede').glob('*.mani')):
        pacote = json.loads(caminho.read_bytes())
        resumo[caminho.stem] = {}
        for tipo in ('farmacias', 'unidades'):
            resumo[caminho.stem][tipo] = {
                item['id']: hashlib.sha256(json.dumps(
                    item, ensure_ascii=False, sort_keys=True,
                    separators=(',', ':')).encode('utf-8')).hexdigest()
                for item in pacote[tipo]
            }
    return resumo


def comparar_rede(anterior, atual):
    totais = {tipo: dict(incluidos=0, removidos=0, alterados=0)
              for tipo in ('farmacias', 'unidades')}
    estados = {}
    for uf in sorted(set(anterior) | set(atual)):
        mudancas = {}
        for tipo in totais:
            antes = anterior.get(uf, {}).get(tipo, {})
            depois = atual.get(uf, {}).get(tipo, {})
            variacao = dict(incluidos=len(depois.keys() - antes.keys()),
                            removidos=len(antes.keys() - depois.keys()),
                            alterados=sum(antes[i] != depois[i]
                                          for i in antes.keys() & depois.keys()))
            mudancas[tipo] = variacao
            for chave, numero in variacao.items():
                totais[tipo][chave] += numero
        if any(any(v.values()) for v in mudancas.values()):
            estados[uf] = mudancas
    return dict(totais=totais, estados=estados)


def registrar_historico(root, status, diferencas):
    caminho = Path(root) / 'data/historico-atualizacoes.json'
    historico = json.loads(caminho.read_bytes()) if caminho.exists() else {'verificacoes': []}
    if not isinstance(historico.get('verificacoes'), list):
        raise ValueError('Histórico anterior inválido; revisão necessária.')
    for registro in [*historico['verificacoes'], status]:
        if not isinstance(registro, dict) or registro.get('resultado') != 'validado':
            raise ValueError('Registro de verificação inválido no histórico.')
        try:
            momento=datetime.fromisoformat(registro['verificado_em'].replace('Z', '+00:00'))
        except (KeyError, TypeError, ValueError, AttributeError) as erro:
            raise ValueError('Data de verificação inválida no histórico.') from erro
        if momento.utcoffset() is None:
            raise ValueError('A verificação precisa informar o fuso horário.')
    evento = dict(verificado_em=status['verificado_em'], resultado='validado',
                  totais=status['totais'], diferencas=diferencas)
    historico['verificacoes'] = (historico['verificacoes'] + [evento])[-30:]
    caminho.write_bytes((json.dumps(historico, ensure_ascii=False, indent=2) + '\n').encode('utf-8'))
