"""Importa campanhas por mês de uma publicação pública, sem inventar agenda local."""
from datetime import date
from html.parser import HTMLParser
import json
from pathlib import Path
import re
from urllib.request import Request, urlopen

FONTE='https://portosrio.gov.br/pt-br/node/4305'
CALENDARIO='https://www.gov.br/saude/pt-br/assuntos/saude-de-a-a-z/c/calendario/saude'
ROOT=Path(__file__).resolve().parents[1]
MESES=['Janeiro','Fevereiro','Março','Abril','Maio','Junho','Julho','Agosto','Setembro','Outubro','Novembro','Dezembro']

class Paragrafos(HTMLParser):
    def __init__(self):super().__init__();self.ativo=False;self.texto=[];self.paragrafos=[]
    def handle_starttag(self,tag,attrs):
        if tag=='p':self.ativo=True;self.texto=[]
        elif tag=='br' and self.ativo:self.texto.append('\n')
    def handle_data(self,data):
        if self.ativo:self.texto.append(data)
    def handle_endtag(self,tag):
        if tag=='p' and self.ativo:
            self.paragrafos.extend(' '.join(linha.split()) for linha in ' '.join(self.texto).splitlines());self.ativo=False

def importar():
    html=urlopen(Request(FONTE,headers={'User-Agent':'Mani/0.1 (catalogo publico)'}),timeout=45).read().decode('utf-8')
    p=Paragrafos();p.feed(html)
    temas=[]
    for texto in p.paragrafos:
        m=re.match(r'^('+'|'.join(MESES)+r')\s+(.+?)\s+[–—-]\s+(.+)',texto)
        if m and len(texto)<350:
            temas.append(dict(mes=MESES.index(m[1])+1,titulo=m[1]+' '+m[2],tema=m[3].rstrip('.'),fonte=FONTE))
    if set(t['mes'] for t in temas)!=set(range(1,13)):raise ValueError('Calendário incompleto; manter a versão anterior e revisar a fonte.')
    dados=dict(consultado_em=date.today().isoformat(),fonte=FONTE,calendario_oficial=CALENDARIO,observacao='Campanhas de conscientização, não agenda municipal nem confirmação de serviços. Cores podem ter mais de uma associação.',campanhas=temas)
    (ROOT/'data/calendario.json').write_bytes((json.dumps(dados,ensure_ascii=False,indent=2)+'\n').encode('utf-8'))
    print(f'{len(temas)} campanhas em 12 meses.')

if __name__=='__main__':importar()
