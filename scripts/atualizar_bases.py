"""Atualiza somente conectores públicos conhecidos, preservando a última versão no Git em caso de falha."""
from datetime import datetime, timezone
import json
from pathlib import Path
import subprocess
import sys

try:
    from .controle_atualizacao import preservar_base, resumo_rede, comparar_rede, registrar_historico
except ImportError:
    from controle_atualizacao import preservar_base, resumo_rede, comparar_rede, registrar_historico

ROOT=Path(__file__).resolve().parents[1]


def rodar(*args):subprocess.run([sys.executable,*args],cwd=ROOT,check=True)


def atualizar(root=ROOT, executar=None):
    root=Path(root)
    executar=executar or rodar
    with preservar_base(root):
        anterior=json.loads((root/'data/rede-metadata.json').read_bytes())
        antes=resumo_rede(root)
        executar('scripts/importar_rede.py','--baixar')
        novo=json.loads((root/'data/rede-metadata.json').read_bytes())
        for tipo in ['farmacias','unidades']:
            if novo['totais'][tipo]<anterior['totais'][tipo]*.8:
                raise ValueError('Queda superior a 20% em '+tipo+'; revisão obrigatória antes de publicar.')
        executar('scripts/atualizar_campanhas.py')
        executar('scripts/importar_calendario.py')
        executar('scripts/validar_rede.py')
        executar('scripts/validar_dados.py','--exigir-dados')
        executar('scripts/conferir_amostra_rede.py')
        diferencas=comparar_rede(antes,resumo_rede(root))
        status=dict(verificado_em=datetime.now(timezone.utc).isoformat(),resultado='validado',fontes=novo['fontes'],totais=novo['totais'],diferencas=diferencas,observacao='Farmácias participantes PFPB, CNES, notícias de vacinação e campanhas de conscientização. O elenco de medicamentos e o piloto de soro mantêm revisão própria; não são sincronizados por este atualizador. Estoque não é confirmado.')
        (root/'data/atualizacao.json').write_bytes((json.dumps(status,ensure_ascii=False,indent=2)+'\n').encode('utf-8'))
        registrar_historico(root,status,diferencas)


if __name__=='__main__':atualizar()
