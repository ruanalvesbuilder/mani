"""Identifica os arquivos oficiais efetivamente lidos pelo importador nacional."""
import hashlib
from pathlib import Path

ARQUIVOS = {'farmacias':'farmacias.xlsx', 'cnes':'cnes-brasil.zip',
            'municipios':'municipios-ibge.json'}


def identificar_origens(cache, urls):
    origens = {}
    for nome, arquivo in ARQUIVOS.items():
        caminho = Path(cache) / arquivo
        resumo = hashlib.sha256()
        tamanho = 0
        with caminho.open('rb') as entrada:
            while bloco := entrada.read(1024 * 1024):
                resumo.update(bloco)
                tamanho += len(bloco)
        if not tamanho:
            raise ValueError('Arquivo de origem vazio: '+arquivo)
        origens[nome] = dict(arquivo=arquivo, url=urls[nome],
                             sha256=resumo.hexdigest(), bytes=tamanho)
    return origens


def conferir_origens(cache, origens):
    esperado = identificar_origens(cache, {k:v['url'] for k,v in origens.items()})
    if esperado != origens:
        raise ValueError('As origens mudaram durante a importação; repetir com arquivos estáveis.')
