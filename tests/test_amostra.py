import json
from pathlib import Path
import tempfile
import unittest
from zipfile import ZipFile

from scripts.conferir_amostra_rede import conferir, ler_planilha
from scripts.proveniencia_rede import ARQUIVOS, identificar_origens


class AmostraTest(unittest.TestCase):
    def setUp(self):
        self.tmp=tempfile.TemporaryDirectory(prefix='mani-amostra-')
        self.addCleanup(self.tmp.cleanup)
        self.root=Path(self.tmp.name)
        self.cache=self.root/'cache'
        self.cache.mkdir()
        (self.root/'data/rede').mkdir(parents=True)
        with ZipFile(self.cache/'farmacias.xlsx','w') as z:
            z.writestr('xl/sharedStrings.xml','<sst xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><si><t>Farmácia original</t></si></sst>')
            z.writestr('xl/worksheets/sheet1.xml','''<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetData><row r="4">
              <c r="A4" t="inlineStr"><is><t>00000000000001</t></is></c>
              <c r="B4" t="s"><v>0</v></c>
              <c r="C4" t="inlineStr"><is><t>Rua A, 1</t></is></c>
              <c r="D4" t="inlineStr"><is><t>Centro</t></is></c>
              <c r="E4" t="inlineStr"><is><t>Cuiabá</t></is></c>
              <c r="F4" t="inlineStr"><is><t>MT</t></is></c>
            </row></sheetData></worksheet>''')
        self.original={'CO_CNES':'1','NO_FANTASIA':'UBS A','NO_BAIRRO':'Centro',
                       'NO_LOGRADOURO':'Rua B','NU_ENDERECO':'2','CO_IBGE':'510340',
                       'TP_UNIDADE':'2','CO_AMBULATORIAL_SUS':'SIM','CO_MOTIVO_DESAB':'',
                       'NU_LATITUDE':'-15,6','NU_LONGITUDE':'-56,1'}
        with ZipFile(self.cache/'cnes-brasil.zip','w') as z:
            z.writestr('cnes_estabelecimentos.json',json.dumps([self.original]))
        (self.cache/'municipios-ibge.json').write_text(json.dumps([
            {'id':5103403,'nome':'Cuiabá','microrregiao':{'mesorregiao':{'UF':{'sigla':'MT'}}}}
        ]),encoding='utf-8')
        self.pacote={'farmacias':[{'id':'pf-1','cnpj':'00000000000001','nome':'Farmácia original',
                     'endereco':'Rua A, 1','bairro':'Centro','municipio':'Cuiabá','uf':'MT',
                     'latitude':None,'longitude':None}],
                     'unidades':[{'id':'cnes-1','cnes':'0000001','nome':'UBS A','bairro':'Centro',
                     'municipio':'Cuiabá','uf':'MT','endereco':'Rua B, 2','tipo':'ubs',
                     'latitude':-15.6,'longitude':-56.1}]}
        self.salvar_pacote()
        urls={k:'https://exemplo.invalid/'+v for k,v in ARQUIVOS.items()}
        meta={'estados':{'MT':{}},'origens':identificar_origens(self.cache,urls)}
        (self.root/'data/rede-metadata.json').write_text(json.dumps(meta),encoding='utf-8')

    def salvar_pacote(self):
        (self.root/'data/rede/MT.mani').write_text(json.dumps(self.pacote),encoding='utf-8')

    def test_compara_campos_reais_com_referencias_de_linha_e_cnes(self):
        relatorio=conferir(self.root,self.cache)
        self.assertEqual(relatorio['resumo']['divergencias'],0)
        self.assertEqual(relatorio['resumo']['registros'],2)
        self.assertEqual(relatorio['registros'][0]['referencias'][0]['linha_planilha'],4)
        self.assertEqual(relatorio['registros'][1]['referencias'][0]['codigo_cnes'],'0000001')
        self.assertEqual(ler_planilha(self.cache/'farmacias.xlsx',{'00000000000001'})['00000000000001']['valores']['B'],'Farmácia original')

    def test_detecta_nome_endereco_e_coordenada_alterados(self):
        self.pacote['farmacias'][0]['nome']='Nome inventado'
        self.pacote['unidades'][0]['endereco']='Rua errada'
        self.pacote['unidades'][0]['latitude']=-16
        self.salvar_pacote()
        relatorio=conferir(self.root,self.cache)
        erros=[c['campo'] for r in relatorio['registros'] for c in r['checks'] if not c['coincide']]
        self.assertCountEqual(erros,['nome','endereco','latitude'])

    def test_recusa_originais_modificados_desde_importacao(self):
        (self.cache/'municipios-ibge.json').write_bytes(b'[]')
        with self.assertRaisesRegex(ValueError,'mudaram'):
            conferir(self.root,self.cache)


if __name__=='__main__':unittest.main()
