"""Monta pacotes estaduais públicos de farmácias PFPB e unidades CNES/SUS.

Fontes brutas em .firecrawl (cache local); nenhum dado de paciente é importado.
"""
import argparse
from collections import defaultdict
from datetime import date
import hashlib
import json
import math
from pathlib import Path
import re
import unicodedata
import tempfile
from urllib.request import Request, urlopen
from zipfile import ZipFile
import xml.etree.ElementTree as ET

import ijson

if __package__:
    from .proveniencia_rede import identificar_origens, conferir_origens
else:
    from proveniencia_rede import identificar_origens, conferir_origens

ROOT = Path(__file__).resolve().parents[1]
CACHE = ROOT / '.firecrawl'
URL_FARMACIAS = 'https://www.gov.br/saude/pt-br/composicao/sectics/farmacia-popular/publicacoes/farmacias-participante-do-programa-farmacia-popular/@@download/file'
URL_CNES = 'https://s3.sa-east-1.amazonaws.com/ckan.saude.gov.br/CNES/cnes_estabelecimentos_json.zip'
URL_IBGE = 'https://servicodados.ibge.gov.br/api/v1/localidades/municipios?orderBy=nome'
UFS = {'11':'RO','12':'AC','13':'AM','14':'RR','15':'PA','16':'AP','17':'TO','21':'MA','22':'PI','23':'CE','24':'RN','25':'PB','26':'PE','27':'AL','28':'SE','29':'BA','31':'MG','32':'ES','33':'RJ','35':'SP','41':'PR','42':'SC','43':'RS','50':'MS','51':'MT','52':'GO','53':'DF'}
TIPOS = {'1':'ubs','2':'ubs','5':'hospital','7':'hospital','15':'unidade_mista','20':'urgencia','21':'urgencia','73':'urgencia','69':'hemoterapia','85':'imunizacao'}


def normalizar(v):
    return ''.join(c for c in unicodedata.normalize('NFD', str(v)).lower() if not unicodedata.combining(c)).strip()


def baixar(url, destino):
    destino = Path(destino)
    destino.parent.mkdir(parents=True, exist_ok=True)
    parcial = None
    try:
        with tempfile.NamedTemporaryFile(dir=destino.parent, prefix=destino.name+'.', suffix='.parte', delete=False) as arquivo:
            parcial = Path(arquivo.name)
            tamanho = 0
            with urlopen(Request(url, headers={'User-Agent':'Mani/0.1 (+https://github.com/ruanalvesbuilder/mani)'}), timeout=90) as resposta:
                previsto = resposta.headers.get('Content-Length')
                while bloco := resposta.read(1024 * 1024):
                    arquivo.write(bloco)
                    tamanho += len(bloco)
                if not tamanho or (previsto is not None and tamanho != int(previsto)):
                    raise ValueError('Download incompleto: '+destino.name)
        parcial.replace(destino)
    finally:
        if parcial is not None:
            parcial.unlink(missing_ok=True)


def ler_farmacias(caminho, estatisticas=None):
    ns = {'s':'http://schemas.openxmlformats.org/spreadsheetml/2006/main'}
    with ZipFile(caminho) as z:
        strings = [''.join(t.itertext()) for t in ET.fromstring(z.read('xl/sharedStrings.xml')).findall('s:si', ns)] if 'xl/sharedStrings.xml' in z.namelist() else []
        resultado = []
        atualizado = None
        for row in ET.fromstring(z.read('xl/worksheets/sheet1.xml')).findall('s:sheetData/s:row', ns):
            valores = {}
            for celula in row.findall('s:c', ns):
                v = celula.find('s:v', ns)
                valor = v.text if v is not None else ''.join(celula.itertext())
                if celula.get('t') == 's': valor = strings[int(valor)]
                valores[re.sub(r'\d', '', celula.get('r'))] = str(valor or '').strip()
            cabecalho = normalizar(valores.get('A',''))
            if re.match(r'^data(?:\s+da\s+extracao)?\s*:', cabecalho):
                extraida = re.fullmatch(r'data(?:\s+da\s+extracao)?\s*:\s*(\d{2})/(\d{2})/(\d{4})', cabecalho)
                if not extraida:
                    raise ValueError('Data de extração PFPB inválida; revisão obrigatória.')
                d,m,a = extraida.groups()
                data_fonte = date(int(a),int(m),int(d)).isoformat()
                if atualizado and atualizado != data_fonte:
                    raise ValueError('Datas de extração PFPB conflitantes; revisão obrigatória.')
                atualizado = data_fonte
            if valores.get('F') not in UFS.values(): continue
            cnpj = re.sub(r'\D','',valores.get('A',''))
            if len(cnpj) != 14: raise ValueError('CNPJ inválido na fonte PFPB')
            resultado.append(dict(id='pf-'+cnpj, cnpj=cnpj, nome=valores['B'], endereco=valores['C'], bairro=valores['D'], municipio=valores['E'], uf=valores['F'], latitude=None, longitude=None, telefone=None, tipo='farmacia'))
    unicos = {}
    repetidas = 0
    for registro in resultado:
        anterior = unicos.get(registro['id'])
        if anterior is not None:
            if anterior != registro:
                raise ValueError('CNPJ com cadastros conflitantes na fonte PFPB; revisão obrigatória.')
            repetidas += 1
        else:
            unicos[registro['id']] = registro
    resultado = list(unicos.values())
    if estatisticas is not None:
        estatisticas.update(linhas_repetidas_identicas=repetidas)
    if not atualizado or len(resultado) < 10000:
        raise ValueError('Lista PFPB incompleta ou formato alterado; revisão obrigatória.')
    if set(r['uf'] for r in resultado) != set(UFS.values()): raise ValueError('Fonte não cobre todas as UFs')
    return resultado, atualizado


def coordenadas(r):
    try:
        lat = float(r.get('NU_LATITUDE','').replace(',','.'))
        lon = float(r.get('NU_LONGITUDE','').replace(',','.'))
        if math.isfinite(lat) and math.isfinite(lon) and -34 <= lat <= 6 and -74 <= lon <= -28 and (lat,lon) != (0,0): return lat,lon
    except (ValueError, TypeError, AttributeError): pass
    return None, None


def montar():
    urls = dict(farmacias=URL_FARMACIAS,cnes=URL_CNES,municipios=URL_IBGE)
    origens = identificar_origens(CACHE, urls)
    qualidade_pfpb = {}
    farmacias, atualizado = ler_farmacias(CACHE / 'farmacias.xlsx', qualidade_pfpb)
    municipios_raw = json.loads((CACHE / 'municipios-ibge.json').read_text(encoding='utf-8'))
    municipios = {}
    nomes = {}
    for m in municipios_raw:
        uf = (m.get('microrregiao') or {}).get('mesorregiao',{}).get('UF',{}).get('sigla') or (m.get('regiao-imediata') or {}).get('regiao-intermediaria',{}).get('UF',{}).get('sigla')
        codigo = str(m['id'])[:6]
        municipios[codigo] = dict(codigo=codigo, municipio=m['nome'], uf=uf)
        nomes[(normalizar(m['nome']),uf)] = codigo
    por_cnpj = {f['cnpj']:f for f in farmacias}
    unidades = []
    centros = defaultdict(lambda: [0.,0.,0])
    cruzamentos = 0
    with ZipFile(CACHE / 'cnes-brasil.zip') as z, z.open('cnes_estabelecimentos.json') as arquivo:
        for r in ijson.items(arquivo, 'item'):
            if str(r.get('CO_MOTIVO_DESAB','')).strip(): continue
            codigo = str(r.get('CO_IBGE',''))
            m = municipios.get(codigo)
            if not m: continue
            lat,lon = coordenadas(r)
            if lat is not None:
                centro = centros[codigo]; centro[0] += lat; centro[1] += lon; centro[2] += 1
            cnpj = str(r.get('NU_CNPJ','')).zfill(14)
            farmacia = por_cnpj.get(cnpj)
            if farmacia and lat is not None and farmacia['uf'] == m['uf'] and normalizar(farmacia['municipio']) == normalizar(m['municipio']):
                farmacia.update(latitude=lat, longitude=lon, telefone=str(r.get('NU_TELEFONE','')).strip() or None, cnes=str(r['CO_CNES']).zfill(7), nome=str(r.get('NO_FANTASIA') or farmacia['nome']))
                cruzamentos += 1
            tipo = TIPOS.get(str(r.get('TP_UNIDADE','')))
            if not tipo or r.get('CO_AMBULATORIAL_SUS') != 'SIM': continue
            unidades.append(dict(id='cnes-'+str(r['CO_CNES']).zfill(7), cnes=str(r['CO_CNES']).zfill(7), nome=r['NO_FANTASIA'], municipio=m['municipio'], uf=m['uf'], endereco=', '.join(str(r.get(k,'')).strip() for k in ['NO_LOGRADOURO','NU_ENDERECO'] if r.get(k)), bairro=r.get('NO_BAIRRO',''), telefone=r.get('NU_TELEFONE') or None, latitude=lat, longitude=lon, tipo=tipo))
    if len(unidades) < 20000: raise ValueError('Extração CNES inesperadamente pequena')
    conferir_origens(CACHE, origens)
    pasta = ROOT / 'data/rede'; pasta.mkdir(exist_ok=True)
    estados = {}
    for uf in sorted(UFS.values()):
        fs = [f for f in farmacias if f['uf'] == uf]
        us = [u for u in unidades if u['uf'] == uf]
        raw = json.dumps(dict(farmacias=fs, unidades=us, consultado_em=date.today().isoformat(), farmacia_atualizado_em=atualizado),ensure_ascii=False,separators=(',',':')).encode('utf-8')
        (pasta / f'{uf}.mani').write_bytes(raw)
        estados[uf] = dict(farmacias=len(fs), unidades=len(us), sha256=hashlib.sha256(raw).hexdigest(), bytes=len(raw))
    cidades = []
    cidades_farmacias = {(normalizar(f['municipio']),f['uf']) for f in farmacias}
    for m in municipios.values():
        c = centros.get(m['codigo'])
        cidades.append(dict(**m, latitude=round(c[0]/c[2],5) if c else None, longitude=round(c[1]/c[2],5) if c else None, farmacias=(normalizar(m['municipio']),m['uf']) in cidades_farmacias))
    meta = dict(consultado_em=date.today().isoformat(), farmacia_atualizado_em=atualizado, fontes=urls, origens=origens, totais=dict(farmacias=len(farmacias), unidades=len(unidades), farmacias_com_coordenadas=sum(f['latitude'] is not None for f in farmacias)), estados=estados, cidades=cidades)
    meta['qualidade_pfpb'] = qualidade_pfpb
    (ROOT / 'data/rede-metadata.json').write_bytes(json.dumps(meta,ensure_ascii=False,separators=(',',':')).encode('utf-8')+b'\n')
    print(json.dumps(meta['totais']), 'UFs', len(estados), 'cruzamentos',cruzamentos)


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--baixar',action='store_true')
    args = parser.parse_args()
    if args.baixar:
        for url,nome in [(URL_FARMACIAS,'farmacias.xlsx'),(URL_CNES,'cnes-brasil.zip'),(URL_IBGE,'municipios-ibge.json')]: baixar(url,CACHE/nome)
    montar()
