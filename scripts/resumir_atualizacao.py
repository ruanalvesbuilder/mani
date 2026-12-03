"""Resumo operacional do workflow; não altera bases nem confirma deploy do site."""
import json
import os
from datetime import datetime
from pathlib import Path
import re

ROOT = Path(__file__).resolve().parents[1]


def numero(valor):
    return str(valor) if type(valor) is int and valor >= 0 else 'não disponível'


def ler_estado(root):
    try:
        dados = json.loads((Path(root) / 'data/atualizacao.json').read_bytes())
        if not isinstance(dados, dict) or not isinstance(dados.get('totais'), dict):
            return None
        data = datetime.fromisoformat(dados.get('verificado_em', ''))
        return dados if data.tzinfo is not None else None
    except (OSError, ValueError, TypeError):
        return None


def resumir(root=ROOT, *, job, fontes, registrado='', sha=''):
    linhas = ['# Atualização das bases — Mani', '']
    estado = ler_estado(root)
    aprovado = job == 'success' and fontes == 'success'
    if estado is None:
        linhas += ['**Estado de dados indisponível ou inválido.** Este resumo não aprova a base.', '']
    elif not aprovado:
        linhas += ['**Execução não concluída com sucesso.** Conferir os logs antes de usar os arquivos desta tentativa.',
                   'O estado abaixo é dos arquivos disponíveis; não comprova nova consulta aprovada ou publicação.', '']
    elif registrado == 'true' and re.fullmatch(r'[a-f0-9]{40}', sha):
        linhas += ['**Fontes validadas e commit enviado ao GitHub.**', f'Commit: `{sha}`.', '']
    elif registrado == 'false':
        linhas += ['**Fontes validadas; nenhum arquivo novo para registrar.**', '']
    else:
        linhas += ['**Fontes validadas; envio de commit não confirmado pelo workflow.**', '']

    try:
        dados = estado
        if dados is None:
            raise ValueError('Estado inválido')
        data = datetime.fromisoformat(dados.get('verificado_em', ''))
        if data.tzinfo is None:
            raise ValueError('Data sem fuso')
        linhas += [f'Registro nos arquivos (com fuso): `{data.isoformat()}`.', '']
        totais = dados.get('totais', {})
        if not isinstance(totais, dict):
            raise ValueError('Totais inválidos')
        linhas += ['| Cadastro | Registros nos arquivos |', '| --- | --- |',
                   f'| Farmácias PFPB | {numero(totais.get("farmacias"))} |',
                   f'| Unidades SUS | {numero(totais.get("unidades"))} |',
                   f'| Farmácias com coordenadas | {numero(totais.get("farmacias_com_coordenadas"))} |', '']
        diferencas = dados.get('diferencas', {})
        diferencas = diferencas.get('totais', {}) if isinstance(diferencas, dict) else {}
        if not isinstance(diferencas, dict) or not diferencas:
            linhas += ['Comparação cadastral não disponível; ausência não significa zero alterações.', '']
        else:
            linhas += ['| Comparação dos arquivos | Incluídos | Removidos | Alterados |', '| --- | --- | --- | --- |']
            for chave, nome in [('farmacias', 'Farmácias'), ('unidades', 'Unidades')]:
                item = diferencas.get(chave, {})
                item = item if isinstance(item, dict) else {}
                linhas.append(f'| {nome} | '+ ' | '.join(numero(item.get(k)) for k in ('incluidos', 'removidos', 'alterados'))+' |')
            linhas.append('')
    except (OSError, ValueError, TypeError):
        linhas += ['Estado de dados indisponível ou inválido. Consulte os logs; este resumo não aprova a base.', '']

    linhas += ['**O site não é publicado por este workflow.** A hospedagem continua no último snapshot implantado.',
               'O elenco de medicamentos e as referências de soro têm revisão própria; estoque e atendimento não são confirmados.']
    return '\n'.join(linhas) + '\n'


if __name__ == '__main__':
    texto = resumir(job=os.environ.get('MANI_ESTADO_JOB', ''), fontes=os.environ.get('MANI_ESTADO_FONTES', ''),
                    registrado=os.environ.get('MANI_REGISTRADO', ''), sha=os.environ.get('MANI_COMMIT_DADOS', ''))
    destino = os.environ.get('GITHUB_STEP_SUMMARY')
    if destino:
        with open(destino, 'a', encoding='utf-8') as arquivo:
            arquivo.write(texto)
    else:
        print(texto, end='')
