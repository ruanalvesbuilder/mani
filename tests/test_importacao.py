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
        self.assertTrue(all(u['latitude'] is None and u['longitude'] is None for u in dados))
        self.assertTrue(all(u['coordenadas_status'] == 'pendente_verificacao' for u in dados))
        invalido = dict(dados[0], latitude=-15.6)
        self.assertTrue(validar([invalido], 'soro'))


if __name__ == '__main__':
    unittest.main()
