import copy
import unittest
from scripts.validar_dados import validar

class ValidacaoTest(unittest.TestCase):
    def setUp(self):
        # Fixture sintética; não representa uma unidade real.
        self.unidade = dict(id="teste", nome="Fixture", municipio="Fixture", uf="MT", endereco="Fixture", telefone="Fixture", latitude=-15.6, longitude=-56.1, tipos_acidente=["cobra"], fonte="https://www.gov.br/teste", atualizado_em="2026-01-01")

    def test_registro_estrutural_valido(self):
        self.assertEqual(validar([self.unidade], "soro"), [])

    def test_rejeita_coordenadas_invalidas(self):
        for valor in [True, float("nan"), float("inf"), 0, "-15"]:
            with self.subTest(valor=valor):
                self.assertTrue(validar([dict(self.unidade, latitude=valor)], "soro"))

    def test_rejeita_fonte_enganosa(self):
        for fonte in ["https://gov.br.exemplo.com", "http://www.gov.br", "https://gov.br@exemplo.com"]:
            self.assertTrue(validar([dict(self.unidade, fonte=fonte)], "soro"))

    def test_rejeita_duplicatas_data_e_tipo(self):
        self.assertTrue(validar([self.unidade, copy.deepcopy(self.unidade)], "soro"))
        self.assertTrue(validar([dict(self.unidade, atualizado_em="2999-01-01")], "soro"))
        self.assertTrue(validar([dict(self.unidade, tipos_acidente=[{}])], "soro"))

    def test_catalogo_e_medicamento_invalidos(self):
        self.assertTrue(validar({}, "soro"))
        self.assertTrue(validar([None], "soro"))
        self.assertTrue(validar([{}], "remedio"))

    def test_medicamento_sem_nome_comercial(self):
        item = dict(id="teste", principio_ativo="Fixture", programa="Fixture", apresentacao="Fixture", nomes_comerciais=[], fonte="https://www.gov.br/teste", atualizado_em="2026-01-01")
        self.assertEqual(validar([item], "remedio"), [])

if __name__ == "__main__":
    unittest.main()
