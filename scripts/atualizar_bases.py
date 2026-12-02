"""Atualiza somente conectores públicos conhecidos, preservando a última versão no Git em caso de falha."""
from datetime import datetime, timezone
import hashlib
import json
from pathlib import Path
import subprocess
import sys

ROOT=Path(__file__).resolve().parents[1]


def rodar(*args):subprocess.run([sys.executable,*args],cwd=ROOT,check=True)


def atualizar():
    anterior=json.loads((ROOT/'data/rede-metadata.json').read_text(encoding='utf-8'))
    rodar('scripts/importar_rede.py','--baixar')
    novo=json.loads((ROOT/'data/rede-metadata.json').read_text(encoding='utf-8'))
    for tipo in ['farmacias','unidades']:
        if novo['totais'][tipo]<anterior['totais'][tipo]*.8:
            raise ValueError('Queda superior a 20% em '+tipo+'; revisão obrigatória antes de publicar.')
    rodar('scripts/atualizar_campanhas.py')
    rodar('scripts/importar_calendario.py')
    rodar('scripts/validar_rede.py')
    rodar('scripts/validar_dados.py','--exigir-dados')
    status=dict(verificado_em=datetime.now(timezone.utc).isoformat(),resultado='validado',fontes=novo['fontes'],totais=novo['totais'],observacao='PFPB, CNES e notícias de vacinação. Estoque não é confirmado; referências de soro continuam no piloto MT.')
    (ROOT/'data/atualizacao.json').write_bytes((json.dumps(status,ensure_ascii=False,indent=2)+'\n').encode('utf-8'))


if __name__=='__main__':atualizar()
