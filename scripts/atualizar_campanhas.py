"""Importa notícias oficiais de vacinação como texto, sem interpretar elegibilidade."""
from datetime import date, timedelta
from html import unescape
from html.parser import HTMLParser
import json
from pathlib import Path
import re
from urllib.request import Request, urlopen
from urllib.parse import urlparse
import xml.etree.ElementTree as ET

ROOT=Path(__file__).resolve().parents[1]
RSS='https://www.gov.br/saude/pt-br/assuntos/noticias/vacinacao/@@RSS'


class TextoOficial(HTMLParser):
    def __init__(self):
        super().__init__();self.profundidade=0;self.partes=[]
    def handle_starttag(self,tag,attrs):
        if dict(attrs).get('id')=='parent-fieldname-text': self.profundidade=1;return
        if self.profundidade and tag not in ['br','img','hr','input','meta','link']: self.profundidade+=1
    def handle_endtag(self,tag):
        if self.profundidade:self.profundidade-=1;self.partes.append(' ')
    def handle_data(self,data):
        if self.profundidade:self.partes.append(data)


def obter(url):
    if urlparse(url).hostname!='www.gov.br':raise ValueError('Fonte fora do domínio permitido')
    with urlopen(Request(url,headers={'User-Agent':'Mani/0.1 (+https://github.com/ruanalvesbuilder/mani)'}),timeout=30) as r:return r.read()


def atualizar():
    feed=ET.fromstring(obter(RSS));noticias=[]
    for item in feed.findall('.//{*}item'):
        titulo=item.findtext('{*}title') or ''
        if not re.search('vacin|imuniza|sarampo|mpox|poliomiel|hpv|influenza',titulo,re.I):continue
        url=item.findtext('{*}link') or ''
        if not url.startswith('https://www.gov.br/saude/'):continue
        parser=TextoOficial();parser.feed(obter(url).decode('utf-8'))
        texto=' '.join(''.join(parser.partes).split())
        if not texto:
            texto=re.sub('<[^>]+>',' ',unescape(item.findtext('{*}description') or ''))
        texto=' '.join(texto.split()[:170])
        ponto=texto.rfind('.')
        texto=texto[:ponto+1] if ponto>150 else texto+'…'
        if not texto:continue
        noticias.append(dict(id=url.rstrip('/').split('/')[-1],titulo=titulo,texto=texto,fonte=url,publicado_em=item.findtext('{*}date'),consultado_em=date.today().isoformat()))
        if len(noticias)>=8:break
    if not noticias:raise ValueError('Feed sem publicações verificáveis; manter versão anterior e revisar fonte.')
    (ROOT/'data/campanhas.json').write_bytes((json.dumps(dict(fonte=RSS,consultado_em=date.today().isoformat(),noticias=noticias),ensure_ascii=False,indent=2)+'\n').encode('utf-8'))
    print('Publicações de vacinação importadas:',len(noticias))


if __name__=='__main__':atualizar()
