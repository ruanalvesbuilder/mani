import hashlib
import json
from pathlib import Path
import unittest

ROOT=Path(__file__).resolve().parents[1]

class AvisosTest(unittest.TestCase):
    def test_avisos_preservam_bytes_e_fonte_da_revisao(self):
        origens=json.loads((ROOT/'licenses/origens.json').read_text(encoding='utf-8'))
        self.assertTrue(origens)
        for pacote,origem in origens.items():
            arquivo=(ROOT/origem['arquivo']).resolve()
            self.assertTrue(arquivo.is_relative_to(ROOT/'licenses/origens'))
            self.assertEqual(hashlib.sha256(arquivo.read_bytes()).hexdigest(),origem['sha256'],pacote)
            self.assertIn(origem['referencia'],origem['fonte'])
            self.assertTrue(origem['fonte'].startswith('https://'))

if __name__=='__main__':unittest.main()
