"""Cruza unidades do piloto com registros oficiais CNES preservados localmente."""
import json
import math
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]


def enriquecer(unidades, fontes):
    por_codigo = {str(f['dados']['codigo_cnes']).zfill(7): f for f in fontes}
    resultado = []
    for unidade in unidades:
        item = dict(unidade)
        fonte = por_codigo.get(unidade['cnes'])
        if fonte:
            registro = fonte['dados']
            lat = registro.get('latitude_estabelecimento_decimo_grau')
            lon = registro.get('longitude_estabelecimento_decimo_grau')
            validas = all(isinstance(v, (int, float)) and not isinstance(v, bool) and math.isfinite(v) for v in [lat, lon])
            if registro.get('codigo_uf') != 51 or not validas or not (-18.1 <= lat <= -7.3 and -61.7 <= lon <= -50.2):
                raise ValueError(f"Coordenadas/UF inválidas para CNES {unidade['cnes']}")
            item.update(latitude=lat, longitude=lon, coordenadas_status='cadastro_cnes',
                        coordenadas_fonte=fonte['url'], coordenadas_consultado_em=fonte['consultado_em'],
                        coordenadas_atualizado_em=registro.get('data_atualizacao'))
        resultado.append(item)
    return resultado


if __name__ == '__main__':
    caminho = ROOT / 'data/unidades.json'
    unidades = json.loads(caminho.read_text(encoding='utf-8'))
    fontes = json.loads((ROOT / 'data/fontes/cnes-unidades-2026-12-01.json').read_text(encoding='utf-8'))
    resultado = enriquecer(unidades, fontes)
    caminho.write_text(json.dumps(resultado, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    print(f"{sum(u.get('coordenadas_status') == 'cadastro_cnes' for u in resultado)} unidades com coordenadas cadastrais CNES.")
