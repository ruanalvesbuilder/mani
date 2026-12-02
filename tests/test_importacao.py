import hashlib
import json
from pathlib import Path
import unittest

from scripts.importar_farmacia import importar
from scripts.validar_dados import validar

ROOT = Path(__file__).resolve().parents[1]


class ImportacaoTest(unittest.TestCase):
    def test_elenco_reproduzivel_e_fontes_integrais(self):
        for item in json.loads((ROOT / 'data/fontes/manifesto.json').read_text()):
            self.assertEqual(hashlib.sha256((ROOT / item['arquivo']).read_bytes()).hexdigest(), item['sha256'])
        esperado = json.loads((ROOT / 'data/medicamentos.json').read_text(encoding='utf-8'))
        self.assertEqual(importar(ROOT / 'data/fontes/farmacia-popular-2026-08-31.pdf'), esperado)
        self.assertEqual(len(esperado), 41)
        self.assertTrue(all(not item['nomes_comerciais'] for item in esperado))

    def test_unidades_sem_coordenadas_nao_recebem_posicao_ficticia(self):
        dados = json.loads((ROOT / 'data/unidades.json').read_text(encoding='utf-8'))
        self.assertEqual(validar(dados, 'soro'), [])
        self.assertTrue(all(isinstance(u['latitude'], float) and isinstance(u['longitude'], float) for u in dados))
        self.assertTrue(all(u['coordenadas_status'] == 'cadastro_cnes' for u in dados))
        desconhecido = dict(dados[0], latitude=None, longitude=None, coordenadas_status='pendente_verificacao')
        self.assertEqual(validar([desconhecido], 'soro'), [])
        invalido = dict(desconhecido, latitude=-15.6)
        self.assertTrue(validar([invalido], 'soro'))

    def test_enriquecimento_reproduzivel_e_rejeita_coordenada_de_outro_estado(self):
        from scripts.enriquecer_coordenadas import enriquecer
        dados = json.loads((ROOT / 'data/unidades.json').read_text(encoding='utf-8'))
        fontes = json.loads((ROOT / 'data/fontes/cnes-unidades-2026-12-01.json').read_text(encoding='utf-8'))
        self.assertEqual(enriquecer(dados, fontes), dados)
        fontes[0]['dados']['codigo_uf'] = 35
        with self.assertRaises(ValueError):
            enriquecer(dados, fontes)


if __name__ == '__main__':
    unittest.main()
