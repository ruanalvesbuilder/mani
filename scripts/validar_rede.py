"""Valida integridade e contagens dos pacotes públicos nacionais."""
import hashlib
import json
import math
import re
from pathlib import Path

ROOT=Path(__file__).resolve().parents[1]


def validar_rede():
    meta=json.loads((ROOT/'data/rede-metadata.json').read_text(encoding='utf-8'))
    origens=meta.get('origens',{})
    arquivos={'farmacias':'farmacias.xlsx','cnes':'cnes-brasil.zip','municipios':'municipios-ibge.json'}
    if set(origens)!=set(arquivos):raise ValueError('Proveniência das origens incompleta.')
    for nome,arquivo in arquivos.items():
        origem=origens[nome]
        if (origem.get('arquivo')!=arquivo or origem.get('url')!=meta['fontes'][nome]
            or not re.fullmatch('[0-9a-f]{64}',origem.get('sha256',''))
            or type(origem.get('bytes')) is not int or origem['bytes']<=0):
            raise ValueError('Proveniência inválida: '+nome)
    if len(meta['estados'])!=27:raise ValueError('Esperadas 27 UFs na rede nacional.')
    totais={'farmacias':0,'unidades':0,'farmacias_com_coordenadas':0}
    ids=set()
    for uf,controle in meta['estados'].items():
        raw=(ROOT/f'data/rede/{uf}.mani').read_bytes()
        if hashlib.sha256(raw).hexdigest()!=controle['sha256']:raise ValueError('Hash inválido: '+uf)
        pacote=json.loads(raw)
        for colecao in ['farmacias','unidades']:
            if len(pacote[colecao])!=controle[colecao]:raise ValueError('Contagem inválida: '+uf)
            totais[colecao]+=len(pacote[colecao])
            for item in pacote[colecao]:
                if item['id'] in ids or item['uf']!=uf or not item['nome'] or not item['municipio'] or not item['endereco']:raise ValueError('Registro inválido: '+item['id'])
                ids.add(item['id'])
                lat,lon=item['latitude'],item['longitude']
                if (lat is None)!=(lon is None):raise ValueError('Coordenada incompleta')
                if lat is not None and (not math.isfinite(lat) or not math.isfinite(lon) or not(-34<=lat<=6 and -74<=lon<=-28)):raise ValueError('Coordenada inválida')
                if colecao=='farmacias' and lat is not None:totais['farmacias_com_coordenadas']+=1
    if totais!=meta['totais']:raise ValueError('Totais incompatíveis')
    return totais


if __name__=='__main__':print(validar_rede())
