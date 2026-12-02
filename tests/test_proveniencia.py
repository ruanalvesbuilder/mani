import hashlib
import io
from pathlib import Path
import tempfile
import unittest
from unittest.mock import patch

from scripts.importar_rede import baixar
from scripts.proveniencia_rede import ARQUIVOS, identificar_origens, conferir_origens


class Resposta(io.BytesIO):
    def __init__(self, conteudo, tamanho=None):
        super().__init__(conteudo)
        self.headers = {} if tamanho is None else {'Content-Length':str(tamanho)}


class ProvenienciaTest(unittest.TestCase):
    def setUp(self):
        self.tmp=tempfile.TemporaryDirectory(prefix='mani-fontes-')
        self.addCleanup(self.tmp.cleanup)
        self.cache=Path(self.tmp.name)
        self.urls={k:'https://exemplo.invalid/'+v for k,v in ARQUIVOS.items()}

    def test_hash_identifica_bytes_e_detecta_troca_apos_leitura(self):
        for nome in ARQUIVOS.values():
            (self.cache/nome).write_bytes(b'origem\r\n')
        origens=identificar_origens(self.cache,self.urls)
        self.assertEqual(origens['cnes']['sha256'],hashlib.sha256(b'origem\r\n').hexdigest())
        conferir_origens(self.cache,origens)
        (self.cache/'cnes-brasil.zip').write_bytes(b'origem\n')
        with self.assertRaisesRegex(ValueError,'mudaram'):
            conferir_origens(self.cache,origens)

    def test_download_truncado_preserva_arquivo_anterior(self):
        destino=self.cache/'fonte.zip'
        destino.write_bytes(b'anterior')
        with patch('scripts.importar_rede.urlopen',return_value=Resposta(b'parcial',100)):
            with self.assertRaisesRegex(ValueError,'incompleto'):
                baixar(self.urls['cnes'],destino)
        self.assertEqual(destino.read_bytes(),b'anterior')
        self.assertFalse(list(self.cache.glob('*.parte')))

    def test_falha_de_conexao_nao_deixa_saida_parcial(self):
        destino=self.cache/'fonte.zip'
        with patch('scripts.importar_rede.urlopen',side_effect=OSError('conexão interrompida')):
            with self.assertRaises(OSError):baixar(self.urls['cnes'],destino)
        self.assertFalse(destino.exists())
        self.assertFalse(list(self.cache.glob('*.parte')))

    def test_download_completo_substitui_arquivo_e_aceita_tamanho_nao_informado(self):
        destino=self.cache/'fonte.zip'
        destino.write_bytes(b'anterior')
        with patch('scripts.importar_rede.urlopen',return_value=Resposta(b'completo',8)):
            baixar(self.urls['cnes'],destino)
        self.assertEqual(destino.read_bytes(),b'completo')
        with patch('scripts.importar_rede.urlopen',return_value=Resposta(b'outro')):
            baixar(self.urls['cnes'],destino)
        self.assertEqual(destino.read_bytes(),b'outro')
        self.assertFalse(list(self.cache.glob('*.parte')))

    def test_origem_vazia_nao_recebe_proveniencia(self):
        for nome in ARQUIVOS.values():(self.cache/nome).write_bytes(b'')
        with self.assertRaisesRegex(ValueError,'vazio'):
            identificar_origens(self.cache,self.urls)

if __name__=='__main__':unittest.main()
