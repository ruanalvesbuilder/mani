"""Regressão do cabeçalho oficial alterado em novembro de 2026."""
from pathlib import Path
import tempfile
import unittest
from xml.sax.saxutils import escape
from zipfile import ZipFile
from scripts.importar_rede import ler_farmacias, UFS


class PlanilhaPFPBTest(unittest.TestCase):
    def test_repeticao_identica_e_consolidada_com_contagem(self):
        with tempfile.TemporaryDirectory() as tmp:
            p=Path(tmp)/'fonte.xlsx'
            self.planilha(p,'Data da Extração: 30/11/2026')
            with ZipFile(p) as z:xml=z.read('xl/worksheets/sheet1.xml').decode()
            primeira=xml[xml.index('<row r="2">'):xml.index('</row>',xml.index('<row r="2">'))+6]
            with ZipFile(p,'w') as z:z.writestr('xl/worksheets/sheet1.xml',xml.replace('</sheetData>',primeira+'</sheetData>'))
            stats={}
            registros,_=ler_farmacias(p,stats)
            self.assertEqual(len(registros),10000)
            self.assertEqual(stats,{'linhas_repetidas_identicas':1})

    def planilha(self, caminho, data, quantidade=10000, duplicar=False):
        def celula(coluna, linha, valor):
            return f'<c r="{coluna}{linha}" t="inlineStr"><is><t>{escape(valor)}</t></is></c>'
        linhas=['<row r="1">'+celula('A',1,data)+'</row>']
        ufs=list(UFS.values())
        for i in range(quantidade):
            valores=[f'{0 if duplicar else i:014}', 'Farmácia teste', 'Rua teste', 'Centro', 'Município teste',ufs[i%len(ufs)]]
            linhas.append(f'<row r="{i+2}">'+''.join(celula(c,i+2,v) for c,v in zip('ABCDEF',valores))+'</row>')
        xml='<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetData>'+''.join(linhas)+'</sheetData></worksheet>'
        with ZipFile(caminho,'w') as z:z.writestr('xl/worksheets/sheet1.xml',xml)

    def test_formatos_oficiais_preservam_data_e_cnpj_com_zero(self):
        with tempfile.TemporaryDirectory() as tmp:
            p=Path(tmp)/'fonte.xlsx'
            for cabecalho in ['Data : 02/10/2026','Data da Extração: 30/11/2026']:
                self.planilha(p,cabecalho)
                registros,data=ler_farmacias(p)
                self.assertEqual(data,'2026-11-30' if 'Extração' in cabecalho else '2026-10-02')
                self.assertEqual(registros[0]['cnpj'],'00000000000000')
                self.assertEqual(len(registros),10000)
                self.assertEqual({r['uf'] for r in registros},set(UFS.values()))

    def test_data_ausente_invalida_e_lista_incompleta_nao_passam(self):
        with tempfile.TemporaryDirectory() as tmp:
            p=Path(tmp)/'fonte.xlsx'
            for data,n,dup in [('Sem data',10000,False),('Data da Extração: 31/11/2026',10000,False),('Data : 30/11/2026',100,False),('Data : 30/11/2026',10000,True)]:
                self.planilha(p,data,n,dup)
                with self.assertRaises(ValueError):ler_farmacias(p)
