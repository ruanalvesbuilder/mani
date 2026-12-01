"""Importa o elenco oficial preservado em data/fontes; não consulta receitas."""
import hashlib
import json
from pathlib import Path
import re
import unicodedata

from pypdf import PdfReader

ROOT = Path(__file__).resolve().parents[1]
URL = "https://www.gov.br/saude/pt-br/composicao/sectics/farmacia-popular/arquivos/lista-de-medicamentos-e-insumos-pfpb.pdf"


def importar(caminho):
    texto = "\n".join(p.extract_text() for p in PdfReader(caminho).pages)
    data = re.search(r"Atualizada em\s+(\d{2})/(\d{2})/(\d{4})", texto)
    if not data:
        raise ValueError("Data do elenco não identificada; revisar fonte antes de importar.")
    dia, mes, ano = data.groups()
    registros = []
    for linha in texto.splitlines():
        linha = " ".join(linha.split()).strip()
        if linha.startswith("OSTEOPOROSE"):
            linha = linha.removeprefix("OSTEOPOROSE").strip()
        if linha.startswith("DIABETES MELLITUS + DOENÇA CARDIOVASCULAR"):
            linha = linha.removeprefix("DIABETES MELLITUS + DOENÇA CARDIOVASCULAR").strip()
        for prefixo in ["DIGNIDADE MENSTRUAL", "INCONTINÊNCIA URINÁRIA"]:
            linha = linha.removeprefix(prefixo).strip()
        if not (re.search(r"\d\s*(mg|mcg|ui)", linha, re.I) or linha in ["absorvente higiênico", "fralda geriátrica"]):
            continue
        slug = unicodedata.normalize("NFKD", linha).encode("ascii", "ignore").decode().lower()
        slug = re.sub(r"[^a-z0-9]+", "-", slug).strip("-")
        principio = re.split(r"\s+\d", linha, maxsplit=1)[0]
        # Combinações mantêm o nome completo para não perder o segundo princípio ativo.
        if " + " in linha:
            principio = linha
        registros.append(dict(
            id=f"pfpb-{slug}", principio_ativo=principio, nomes_comerciais=[],
            programa="Farmácia Popular", apresentacao=linha, fonte=URL,
            atualizado_em=f"{ano}-{mes}-{dia}", consultado_em="2026-12-01",
            tipo="insumo" if linha in ["absorvente higiênico", "fralda geriátrica"] else "medicamento",
            acesso="gratuito_conforme_regras", fonte_pagina=1,
        ))
    if len(registros) != 41 or len({r["id"] for r in registros}) != 41:
        raise ValueError("Elenco mudou: esperados 41 itens únicos. Revisar importador e fonte.")
    return registros


if __name__ == "__main__":
    caminho = ROOT / "data/fontes/farmacia-popular-2026-08-31.pdf"
    dados = importar(caminho)
    (ROOT / "data/medicamentos.json").write_text(json.dumps(dados, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"Importados {len(dados)} itens. SHA-256 da fonte: {hashlib.sha256(caminho.read_bytes()).hexdigest()}")
