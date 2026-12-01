"""Validação estrutural dos catálogos públicos, sem dependências externas."""
import argparse
from datetime import date
import json
import math
from pathlib import Path
from urllib.parse import urlparse

ROOT = Path(__file__).resolve().parents[1]

def validar(registros, modulo):
    erros = []
    if not isinstance(registros, list):
        return ["O catálogo deve ser uma lista."]
    ids = set()
    comuns = ["id", "fonte", "atualizado_em"]
    campos = comuns + (["nome", "municipio", "uf", "endereco", "telefone"] if modulo == "soro" else ["principio_ativo", "programa", "apresentacao"])
    for i, item in enumerate(registros):
        prefixo = f"Registro {i + 1}"
        if not isinstance(item, dict):
            erros.append(f"{prefixo}: deve ser um objeto.")
            continue
        for campo in campos:
            if not isinstance(item.get(campo), str) or not item[campo].strip():
                erros.append(f"{prefixo}: {campo} obrigatório e textual.")
        identidade = item.get("id")
        if isinstance(identidade, str):
            if identidade in ids:
                erros.append(f"{prefixo}: id duplicado.")
            ids.add(identidade)
        fonte = urlparse(item.get("fonte") if isinstance(item.get("fonte"), str) else "")
        host = fonte.hostname or ""
        if fonte.scheme != "https" or not (host == "gov.br" or host.endswith(".gov.br")) or fonte.username or fonte.password:
            erros.append(f"{prefixo}: fonte deve ser HTTPS governamental.")
        try:
            valor = item.get("atualizado_em")
            if not isinstance(valor, str) or len(valor) != 10:
                raise ValueError()
            atualizacao = date.fromisoformat(valor)
            if atualizacao > date.today():
                raise ValueError()
        except (ValueError, TypeError):
            erros.append(f"{prefixo}: data inválida ou futura.")
        if modulo == "soro":
            if item.get("uf") != "MT":
                erros.append(f"{prefixo}: esta etapa aceita apenas MT.")
            sem_coordenadas = item.get("latitude") is None and item.get("longitude") is None and item.get("coordenadas_status") == "pendente_verificacao"
            for campo, minimo, maximo in [("latitude", -18.1, -7.3), ("longitude", -61.7, -50.2)]:
                if sem_coordenadas:
                    continue
                valor = item.get(campo)
                if isinstance(valor, bool) or not isinstance(valor, (int, float)) or not math.isfinite(valor) or not minimo <= valor <= maximo:
                    erros.append(f"{prefixo}: {campo} fora dos limites preliminares de MT.")
            tipos = item.get("tipos_acidente")
            if not isinstance(tipos, list) or not tipos or any(not isinstance(t, str) or t not in {"cobra", "escorpiao", "aranha", "lagarta"} for t in tipos):
                erros.append(f"{prefixo}: tipos de acidente inválidos.")
        else:
            nomes = item.get("nomes_comerciais")
            if not isinstance(nomes, list) or any(not isinstance(n, str) or not n.strip() for n in nomes):
                erros.append(f"{prefixo}: nomes comerciais inválidos.")
    return erros

def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--exigir-dados", action="store_true")
    args = parser.parse_args()
    erros = []
    for arquivo, modulo in [("unidades.json", "soro"), ("medicamentos.json", "remedio")]:
        try:
            registros = json.loads((ROOT / "data" / arquivo).read_text(encoding="utf-8"))
            falhas = validar(registros, modulo)
            if args.exigir_dados and registros == []:
                falhas.append("Catálogo vazio: importação oficial pendente.")
            erros.extend(f"{arquivo}: {erro}" for erro in falhas)
        except (OSError, ValueError) as exc:
            erros.append(f"{arquivo}: {exc}")
    for erro in erros:
        print(erro)
    if not erros:
        print("Estrutura válida. Catálogos vazios são permitidos apenas em desenvolvimento.")
    return 1 if erros else 0

if __name__ == "__main__":
    raise SystemExit(main())
