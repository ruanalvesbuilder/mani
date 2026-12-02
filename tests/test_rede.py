import json
from pathlib import Path
import unittest
from urllib.parse import urlparse

from scripts.validar_rede import validar_rede

ROOT=Path(__file__).resolve().parents[1]

class RedeNacionalTest(unittest.TestCase):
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

if __name__=='__main__':unittest.main()
