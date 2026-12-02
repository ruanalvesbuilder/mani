"""Confronta uma amostra determinística dos pacotes com os arquivos de origem.

Leitura própria de XML/XLSX e JSON/CNES, sem reutilizar a transformação do
importador. Verifica fidelidade documental; não é conferência de campo.
"""
import argparse
from datetime import datetime, timezone
import hashlib
import json
from pathlib import Path
import re
import unicodedata
import xml.etree.ElementTree as ET
from zipfile import ZipFile

import ijson

if __package__:
    from .proveniencia_rede import conferir_origens
else:
    from proveniencia_rede import conferir_origens

ROOT=Path(__file__).resolve().parents[1]
NS={'s':'http://schemas.openxmlformats.org/spreadsheetml/2006/main'}
TIPOS={'1':'ubs','2':'ubs','5':'hospital','7':'hospital','15':'unidade_mista',
       '20':'urgencia','21':'urgencia','73':'urgencia','69':'hemoterapia','85':'imunizacao'}


def texto(valor):
    return '' if valor is None else str(valor).strip()


def sem_acentos(valor):
    return ''.join(c for c in unicodedata.normalize('NFD',texto(valor)).casefold()
                   if not unicodedata.combining(c))


def ler_planilha(caminho, cnpjs):
    achados={}
    with ZipFile(caminho) as z:
        raiz=ET.fromstring(z.read('xl/sharedStrings.xml'))
        strings=[''.join(t.text or '' for t in si.findall('.//s:t',NS))
                 for si in raiz.findall('s:si',NS)]
        for linha in ET.fromstring(z.read('xl/worksheets/sheet1.xml')).findall('s:sheetData/s:row',NS):
            valores={}
            for celula in linha.findall('s:c',NS):
                coluna=re.match(r'[A-Z]+',celula.attrib['r'])[0]
                valor=celula.findtext('s:v',default='',namespaces=NS)
                if celula.get('t')=='s':valor=strings[int(valor)]
                elif celula.get('t')=='inlineStr':valor=''.join(celula.find('s:is',NS).itertext())
                valores[coluna]=texto(valor)
            cnpj=re.sub(r'\D','',valores.get('A',''))
            if cnpj in cnpjs:
                achados[cnpj]=dict(linha=int(linha.get('r')),valores=valores)
    return achados


def selecionar(root, estados):
    amostra=[]
    for uf in sorted(estados):
        pacote=json.loads((root/f'data/rede/{uf}.mani').read_bytes())
        for coordenada in (True,False):
            grupo=sorted((f for f in pacote['farmacias']
                          if (f['latitude'] is not None)==coordenada),key=lambda f:f['id'])
            if grupo:amostra.append(dict(uf=uf,colecao='farmacias',registro=grupo[0]))
        unidades=sorted(pacote['unidades'],key=lambda u:u['id'])
        if unidades:amostra.append(dict(uf=uf,colecao='unidades',registro=unidades[0]))
    return amostra


def municipios_ibge(caminho):
    saida={}
    for m in json.loads(caminho.read_bytes()):
        uf=(m.get('microrregiao') or {}).get('mesorregiao',{}).get('UF',{}).get('sigla')
        if not uf:uf=(m.get('regiao-imediata') or {}).get('regiao-intermediaria',{}).get('UF',{}).get('sigla')
        saida[str(m['id'])[:6]]=(m['nome'],uf)
    return saida


def numero_coord(valor):
    try:return float(texto(valor).replace(',','.'))
    except ValueError:return None


def conferir(root=ROOT,cache=None):
    root=Path(root)
    cache=Path(cache) if cache else root/'.firecrawl'
    metadata=(root/'data/rede-metadata.json').read_bytes()
    meta=json.loads(metadata)
    conferir_origens(cache,meta['origens'])
    amostra=selecionar(root,meta['estados'])
    planilha=ler_planilha(cache/'farmacias.xlsx',{r['registro']['cnpj'] for r in amostra if r['colecao']=='farmacias'})
    cidades=municipios_ibge(cache/'municipios-ibge.json')
    alvos={r['registro']['cnes'] for r in amostra if r['registro'].get('cnes')}
    cnes={}
    with ZipFile(cache/'cnes-brasil.zip') as z,z.open('cnes_estabelecimentos.json') as entrada:
        for registro in ijson.items(entrada,'item'):
            codigo=texto(registro.get('CO_CNES')).zfill(7)
            if codigo in alvos:cnes[codigo]=registro
            if cnes.keys()>=alvos:break
    resultados=[]
    for selecionado in amostra:
        r=selecionado['registro']
        checks=[]
        alertas=[]
        referencias=[]
        def campo(nome,esperado,obtido):
            igual=esperado==obtido
            if isinstance(esperado,float) and isinstance(obtido,(int,float)):
                igual=abs(esperado-obtido)<1e-7
            checks.append(dict(campo=nome,esperado=esperado,obtido=obtido,coincide=igual))
        original=cnes.get(r.get('cnes'))
        if selecionado['colecao']=='farmacias':
            linha=planilha.get(r['cnpj'])
            campo('cnpj_presente_na_planilha',True,linha is not None)
            if linha:
                v=linha['valores']
                referencias.append(dict(origem='farmacias',linha_planilha=linha['linha'],cnpj=r['cnpj']))
                for atributo,coluna in [('endereco','C'),('bairro','D'),('municipio','E'),('uf','F')]:campo(atributo,v.get(coluna,''),r.get(atributo))
                campo('nome',original.get('NO_FANTASIA') if original and original.get('NO_FANTASIA') else v['B'],r['nome'])
            if r.get('cnes'):
                campo('cnes_presente_na_origem',True,original is not None)
                if original:
                    campo('cnpj_cruzado',texto(original.get('NU_CNPJ')).zfill(14),r['cnpj'])
                    cidade=cidades.get(texto(original.get('CO_IBGE')))
                    campo('municipio_cruzado',sem_acentos(cidade[0]) if cidade else None,sem_acentos(r['municipio']))
                    campo('uf_cruzada',cidade[1] if cidade else None,r['uf'])
                    endereco_cnes=', '.join(texto(original.get(k)) for k in ('NO_LOGRADOURO','NU_ENDERECO') if original.get(k))
                    if sem_acentos(endereco_cnes)!=sem_acentos(r['endereco']):
                        alertas.append(dict(codigo='textos_de_endereco_diferentes',pfpb=r['endereco'],cnes=endereco_cnes,observacao='Diferença textual requer leitura; pode ser abreviação ou endereço divergente. Não é verificação geográfica.'))
        else:
            campo('cnes_presente_na_origem',True,original is not None)
            if original:
                for atributo,coluna in [('nome','NO_FANTASIA'),('bairro','NO_BAIRRO')]:campo(atributo,original.get(coluna,''),r.get(atributo))
                cidade=cidades.get(texto(original.get('CO_IBGE')))
                campo('municipio',cidade[0] if cidade else None,r['municipio'])
                campo('uf',cidade[1] if cidade else None,r['uf'])
                campo('endereco',', '.join(texto(original.get(k)) for k in ('NO_LOGRADOURO','NU_ENDERECO') if original.get(k)),r['endereco'])
                campo('tipo',TIPOS.get(texto(original.get('TP_UNIDADE'))),r['tipo'])
                campo('atende_sus',True,original.get('CO_AMBULATORIAL_SUS')=='SIM')
        if original:
            referencias.append(dict(origem='cnes',codigo_cnes=r['cnes'],codigo_municipio=texto(original.get('CO_IBGE'))))
            campo('registro_habilitado','',texto(original.get('CO_MOTIVO_DESAB')))
            for atributo,coluna in [('latitude','NU_LATITUDE'),('longitude','NU_LONGITUDE')]:
                if r[atributo] is not None:campo(atributo,numero_coord(original.get(coluna)),r[atributo])
        resultados.append(dict(id=r['id'],uf=r['uf'],colecao=selecionado['colecao'],referencias=referencias,checks=checks,alertas=alertas))
    conferir_origens(cache,meta['origens'])
    divergencias=sum(not c['coincide'] for r in resultados for c in r['checks'])
    return dict(gerado_em=datetime.now(timezone.utc).isoformat(),metodo='Menor ID por UF: uma farmácia com coordenadas, uma sem e uma unidade, quando existentes. Leitura documental independente da transformação.',limite='Amostra documental automatizada; não atesta atendimento, estoque, vigência ou posição física.',metadata_sha256=hashlib.sha256(metadata).hexdigest(),origens=meta['origens'],resumo=dict(registros=len(resultados),ufs=len({r['uf'] for r in resultados}),campos_comparados=sum(len(r['checks']) for r in resultados),divergencias=divergencias,alertas_endereco=sum(len(r['alertas']) for r in resultados)),registros=resultados)


if __name__=='__main__':
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--cache',type=Path)
    args=parser.parse_args()
    relatorio=conferir(cache=args.cache)
    destino=ROOT/'data/fontes/amostra-rede.json'
    destino.write_bytes((json.dumps(relatorio,ensure_ascii=False,indent=2)+'\n').encode('utf-8'))
    print(json.dumps(relatorio['resumo'],ensure_ascii=False))
    if relatorio['resumo']['divergencias']:raise SystemExit('A amostra divergiu das origens; revisar antes de publicar.')
