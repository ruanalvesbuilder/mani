import json
from pathlib import Path
import tempfile
import unittest

from scripts.resumir_atualizacao import resumir


class ResumoAtualizacaoTest(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory(prefix='mani-resumo-')
        self.addCleanup(self.tmp.cleanup)
        self.root = Path(self.tmp.name)
        (self.root / 'data').mkdir()
        self.arquivo = self.root / 'data/atualizacao.json'
        self.estado = {'verificado_em': '2026-12-02T13:47:05+00:00',
                       'totais': {'farmacias': 10, 'unidades': 20, 'farmacias_com_coordenadas': 3},
                       'diferencas': {'totais': {'farmacias': {'incluidos': 1, 'removidos': 0, 'alterados': 2},
                                                  'unidades': {'incluidos': 0, 'removidos': 0, 'alterados': 0}}}}
        self.escrever()

    def escrever(self):
        self.arquivo.write_text(json.dumps(self.estado), encoding='utf-8')

    def test_commit_confirmado_nao_equivale_a_deploy_e_nao_muda_dados(self):
        antes = self.arquivo.read_bytes()
        texto = resumir(self.root, job='success', fontes='success', registrado='true', sha='a'*40)
        self.assertIn('commit enviado ao GitHub', texto)
        self.assertIn('| Farmácias | 1 | 0 | 2 |', texto)
        self.assertIn('O site não é publicado por este workflow', texto)
        self.assertEqual(self.arquivo.read_bytes(), antes)

    def test_falha_de_fonte_nao_apresenta_base_anterior_como_nova(self):
        texto = resumir(self.root, job='failure', fontes='failure')
        self.assertIn('não comprova nova consulta aprovada', texto)
        self.assertNotIn('Fontes validadas', texto)
        self.assertIn('2026-12-02T13:47:05+00:00', texto)

    def test_falha_apos_consulta_nao_confirma_registro(self):
        texto = resumir(self.root, job='failure', fontes='success')
        self.assertNotIn('commit enviado', texto)
        self.assertIn('Execução não concluída com sucesso', texto)

    def test_comparacao_ausente_e_commit_nao_confirmado_sao_explicitos(self):
        del self.estado['diferencas']
        self.escrever()
        texto = resumir(self.root, job='success', fontes='success', registrado='true', sha='invalido')
        self.assertIn('envio de commit não confirmado', texto)
        self.assertIn('ausência não significa zero alterações', texto)
        sem_mudanca = resumir(self.root, job='success', fontes='success', registrado='false')
        self.assertIn('nenhum arquivo novo para registrar', sem_mudanca)

    def test_estado_ausente_corrompido_ou_totais_invalidos_nao_quebra_diagnostico(self):
        for conteudo in [None, '{invalido', '[]', '{"verificado_em":"sem data"}']:
            if conteudo is None:
                self.arquivo.unlink(missing_ok=True)
            else:
                self.arquivo.write_text(conteudo, encoding='utf-8')
            texto = resumir(self.root, job='failure', fontes='skipped')
            self.assertIn('Estado de dados indisponível ou inválido', texto)
            falso_sucesso = resumir(self.root, job='success', fontes='success', registrado='true', sha='a'*40)
            self.assertNotIn('commit enviado', falso_sucesso)
        self.estado['totais']['farmacias'] = True
        self.escrever()
        self.assertIn('| Farmácias PFPB | não disponível |', resumir(self.root, job='failure', fontes='success'))


if __name__ == '__main__':
    unittest.main()
