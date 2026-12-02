import json
import hashlib
from pathlib import Path
import unittest
from urllib.parse import urlparse

from scripts.validar_rede import validar_rede

ROOT=Path(__file__).resolve().parents[1]

class RedeNacionalTest(unittest.TestCase):
    def test_relatorio_publicado_corresponde_aos_metadados_e_registros(self):
        relatorio=json.loads((ROOT/'data/fontes/amostra-rede.json').read_bytes())
        metadata=(ROOT/'data/rede-metadata.json').read_bytes()
        self.assertEqual(relatorio['metadata_sha256'],hashlib.sha256(metadata).hexdigest())
        self.assertEqual(relatorio['origens'],json.loads(metadata)['origens'])
        self.assertEqual({r['uf'] for r in relatorio['registros']},set(json.loads(metadata)['estados']))
        self.assertTrue(all(c['coincide'] for r in relatorio['registros'] for c in r['checks']))
        self.assertEqual(relatorio['resumo']['campos_comparados'],sum(len(r['checks']) for r in relatorio['registros']))
        self.assertEqual(relatorio['resumo']['divergencias'],0)
        for r in relatorio['registros']:
            pacote=json.loads((ROOT/f"data/rede/{r['uf']}.mani").read_bytes())
            atual=next(i for i in pacote[r['colecao']] if i['id']==r['id'])
            for c in r['checks']:
                if c['campo'] in atual:self.assertEqual(c['obtido'],atual[c['campo']])

    def test_integridade_de_todas_as_ufs(self):
        totais=validar_rede()
        self.assertGreater(totais['farmacias'],10000)
        self.assertGreater(totais['unidades'],10000)
        self.assertLess(totais['farmacias_com_coordenadas'],totais['farmacias'])

    def test_publicacoes_tem_fonte_e_nao_sao_campanhas_locais_inventadas(self):
        dados=json.loads((ROOT/'data/campanhas.json').read_text(encoding='utf-8'))
        self.assertTrue(dados['noticias'])
        for noticia in dados['noticias']:
            self.assertEqual(urlparse(noticia['fonte']).hostname,'www.gov.br')
            self.assertLessEqual(len(noticia['texto'].split()),180)
            self.assertNotIn('<script',noticia['texto'])

    def test_farmacia_sem_coordenada_preserva_ausencia(self):
        pacote=json.loads((ROOT/'data/rede/MT.mani').read_text(encoding='utf-8'))
        sem=[f for f in pacote['farmacias'] if f['latitude'] is None]
        self.assertTrue(sem)
        self.assertTrue(all(f['longitude'] is None for f in sem))
        self.assertTrue(all('estoque' not in f for f in pacote['farmacias']))

    def test_calendario_tem_os_12_meses_e_contatos_sao_acionaveis(self):
        calendario=json.loads((ROOT/'data/calendario.json').read_text(encoding='utf-8'))
        self.assertEqual({c['mes'] for c in calendario['campanhas']},set(range(1,13)))
        titulos={c['titulo'] for c in calendario['campanhas']}
        self.assertTrue({'Janeiro Branco','Fevereiro Roxo','Setembro Amarelo'}<=titulos)
        self.assertTrue(all(not t.startswith('Janeiro Janeiro') for t in titulos))
        for c in calendario['campanhas']:
            self.assertTrue(c['fonte'].startswith('https://portosrio.gov.br/'))
        contatos=json.loads((ROOT/'data/contatos.json').read_text(encoding='utf-8'))
        por_id={c['id']:c for c in contatos}
        self.assertEqual(por_id['samu']['numero'],'192')
        self.assertEqual(por_id['policia']['numero'],'190')
        self.assertTrue(all(c['fonte'].startswith('https://') for c in contatos))

if __name__=='__main__':unittest.main()
