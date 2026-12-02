import json
from datetime import datetime, timedelta, timezone
from pathlib import Path
import tempfile
import unittest

from scripts.atualizar_bases import atualizar
from scripts.controle_atualizacao import preservar_base, resumo_rede, comparar_rede, registrar_historico


class AtualizacaoTest(unittest.TestCase):
    def setUp(self):
        self.tmp=tempfile.TemporaryDirectory(prefix='mani-teste-atualizacao-')
        self.addCleanup(self.tmp.cleanup)
        self.root=Path(self.tmp.name)
        (self.root/'data/rede').mkdir(parents=True)
        self.meta={'totais':{'farmacias':100,'unidades':100},'fontes':{'cnes':'https://exemplo.invalid/fonte'}}
        self.escrever('rede-metadata.json',self.meta)
        self.escrever('rede/MT.mani',{'farmacias':[{'id':'pf-1','nome':'Farmácia A'}],'unidades':[]})
        (self.root/'data/campanhas.json').write_bytes(b'{"original":true}\r\n')

    def escrever(self,nome,valor):
        (self.root/'data'/nome).parent.mkdir(parents=True,exist_ok=True)
        (self.root/'data'/nome).write_text(json.dumps(valor),encoding='utf-8')

    def test_divergencia_da_amostra_restaura_relatorio_e_dados(self):
        self.escrever('fontes/amostra-rede.json',{'anterior':True})
        anterior=(self.root/'data/fontes/amostra-rede.json').read_bytes()
        chamadas=[]
        def executar(*args):
            chamadas.append(args[0])
            if args[0]=='scripts/conferir_amostra_rede.py':
                self.escrever('fontes/amostra-rede.json',{'divergencias':1})
                raise ValueError('amostra divergiu')
        with self.assertRaisesRegex(ValueError,'amostra divergiu'):
            atualizar(self.root,executar)
        self.assertEqual(chamadas[-1],'scripts/conferir_amostra_rede.py')
        self.assertEqual((self.root/'data/fontes/amostra-rede.json').read_bytes(),anterior)
        self.assertFalse((self.root/'data/atualizacao.json').exists())

    def test_falha_restaura_bytes_e_nao_deixa_saidas_novas(self):
        originais={p:p.read_bytes() for p in (self.root/'data').rglob('*') if p.is_file()}
        with self.assertRaisesRegex(RuntimeError,'fonte indisponível'):
            with preservar_base(self.root):
                self.escrever('campanhas.json',{'novo':True})
                self.escrever('rede/AC.mani',{'farmacias':[],'unidades':[]})
                self.escrever('atualizacao.json',{'resultado':'incompleto'})
                raise RuntimeError('fonte indisponível')
        self.assertEqual({p:p.read_bytes() for p in (self.root/'data').rglob('*') if p.is_file()},originais)

    def test_queda_de_cobertura_interrompe_pipeline_e_restaura_metadados(self):
        chamadas=[]
        def executar(*args):
            chamadas.append(args[0])
            self.escrever('rede-metadata.json',{**self.meta,'totais':{'farmacias':79,'unidades':100}})
        with self.assertRaisesRegex(ValueError,'20%'):
            atualizar(self.root,executar)
        self.assertEqual(chamadas,['scripts/importar_rede.py'])
        self.assertEqual(json.loads((self.root/'data/rede-metadata.json').read_bytes()),self.meta)
        self.assertFalse((self.root/'data/atualizacao.json').exists())

    def test_falha_tardia_nao_publica_status_ou_historico(self):
        def executar(*args):
            if args[0]=='scripts/validar_dados.py':
                raise ValueError('catálogo inválido')
            self.escrever('calendario.json',{'provisorio':True})
        with self.assertRaisesRegex(ValueError,'catálogo inválido'):
            atualizar(self.root,executar)
        self.assertFalse((self.root/'data/calendario.json').exists())
        self.assertFalse((self.root/'data/historico-atualizacoes.json').exists())

    def test_diferencas_ignoram_ordem_e_contam_mudancas_institucionais(self):
        antes=resumo_rede(self.root)
        self.escrever('rede/MT.mani',{'farmacias':[{'nome':'Farmácia B','id':'pf-2'},{'nome':'Farmácia A','id':'pf-1'}],'unidades':[]})
        diff=comparar_rede(antes,resumo_rede(self.root))
        self.assertEqual(diff['totais']['farmacias'],{'incluidos':1,'removidos':0,'alterados':0})
        antes=resumo_rede(self.root)
        self.escrever('rede/MT.mani',{'farmacias':[{'id':'pf-2','nome':'Novo nome'}],'unidades':[]})
        diff=comparar_rede(antes,resumo_rede(self.root))
        self.assertEqual(diff['totais']['farmacias'],{'incluidos':0,'removidos':1,'alterados':1})
        self.assertEqual(set(diff['estados']),{'MT'})

    def test_sucesso_registra_validacao_sem_copiar_registros_individuais(self):
        atualizar(self.root,lambda *args:None)
        status=json.loads((self.root/'data/atualizacao.json').read_bytes())
        self.assertEqual(status['resultado'],'validado')
        self.assertEqual(status['diferencas']['estados'],{})
        for i in range(35):
            momento=(datetime(2026,1,1,tzinfo=timezone.utc)+timedelta(seconds=i)).isoformat()
            registrar_historico(self.root,{**status,'verificado_em':momento},status['diferencas'])
        historico=json.loads((self.root/'data/historico-atualizacoes.json').read_bytes())
        self.assertEqual(len(historico['verificacoes']),30)
        self.assertEqual(historico['verificacoes'][0]['verificado_em'],'2026-01-01T00:00:05+00:00')
        self.assertNotIn('pf-1',json.dumps(historico))

    def test_historico_corrompido_aborta_e_preserva_ultima_base(self):
        self.escrever('historico-atualizacoes.json',{'verificacoes':['registro corrompido']})
        anterior=(self.root/'data/historico-atualizacoes.json').read_bytes()
        with self.assertRaisesRegex(ValueError,'Registro de verificação inválido'):
            atualizar(self.root,lambda *args:None)
        self.assertFalse((self.root/'data/atualizacao.json').exists())
        self.assertEqual((self.root/'data/historico-atualizacoes.json').read_bytes(),anterior)

    def test_ordem_dos_registros_e_das_propriedades_nao_inventa_alteracoes(self):
        self.escrever('rede/MT.mani',{'farmacias':[{'id':'1','nome':'A'},{'id':'2','nome':'B'}],'unidades':[]})
        antes=resumo_rede(self.root)
        self.escrever('rede/MT.mani',{'farmacias':[{'nome':'B','id':'2'},{'nome':'A','id':'1'}],'unidades':[]})
        self.assertEqual(comparar_rede(antes,resumo_rede(self.root))['estados'],{})

if __name__=='__main__':unittest.main()
