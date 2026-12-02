import metadata from '../../../data/rede-metadata.json';
import { Coordenadas, distanciaKm, normalizar } from './domain';

export const redeMetadata = metadata;
export const estadosRede = Object.keys(metadata.estados).sort();
export type LocalRede = {
  id: string; nome: string; uf: string; municipio: string; endereco: string; bairro: string;
  tipo: string; latitude: number | null; longitude: number | null; telefone: string | null;
  cnpj?: string; cnes?: string;
};
export type PacoteRede = { farmacias: LocalRede[]; unidades: LocalRede[]; consultado_em?: string; farmacia_atualizado_em?: string };
export function validarPacoteRede(valor: unknown, uf: string): PacoteRede {
  const v = valor as PacoteRede;
  if (!v || !Array.isArray(v.farmacias) || !Array.isArray(v.unidades)) throw new Error('Pacote de dados inválido.');
  for (const r of [...v.farmacias, ...v.unidades]) {
    if (!r || r.uf !== uf || typeof r.id !== 'string' || typeof r.nome !== 'string' || typeof r.municipio !== 'string' || typeof r.endereco !== 'string') throw new Error('Registro inválido na base regional.');
  }
  return v;
}
export function cidadeSugerida(posicao?: Coordenadas) {
  if (!posicao) return undefined;
  const candidatos = metadata.cidades.filter(c => c.latitude !== null && c.longitude !== null)
    .map(c => ({ ...c, distancia: distanciaKm(posicao, { latitude: c.latitude!, longitude: c.longitude! }) }))
    .sort((a,b) => a.distancia - b.distancia);
  return candidatos[0]?.distancia <= 80 ? candidatos[0] : undefined;
}
export function filtrarRede(dados: LocalRede[], consulta = '', municipio = '', tipo = '', posicao?: Coordenadas) {
  const q = normalizar(consulta), cidade = normalizar(municipio);
  return dados.filter(l => (!tipo || l.tipo === tipo) && (!cidade || normalizar(l.municipio).includes(cidade)) && (!q || normalizar(`${l.nome} ${l.municipio} ${l.bairro} ${l.endereco}`).includes(q)))
    .map(l => ({ ...l, distancia: posicao && l.latitude !== null && l.longitude !== null ? distanciaKm(posicao, { latitude:l.latitude,longitude:l.longitude }) : null }))
    .sort((a,b) => (a.distancia ?? Infinity) - (b.distancia ?? Infinity) || a.nome.localeCompare(b.nome, 'pt-BR'));
}
export const tipoLocal: Record<string,string> = { farmacia:'Farmácia Popular',ubs:'Unidade básica',hospital:'Hospital',urgencia:'Pronto atendimento',unidade_mista:'Unidade mista',hemoterapia:'Hemoterapia',imunizacao:'Centro de imunização' };
export function fonteLocal(l: LocalRede) {
  return l.tipo === 'farmacia' ? metadata.fontes.farmacias : `https://apidadosabertos.saude.gov.br/cnes/estabelecimentos/${l.cnes}`;
}
export function enderecoCompleto(l: LocalRede) { return [l.endereco,l.bairro,l.municipio,l.uf,'Brasil'].filter(Boolean).join(', '); }
export function mapaUrl(l: LocalRede) {
  if (l.latitude !== null && l.longitude !== null) {
    const d=.012,lat=l.latitude,lon=l.longitude;
    return `https://www.openstreetmap.org/export/embed.html?bbox=${lon-d},${lat-d},${lon+d},${lat+d}&layer=mapnik&marker=${lat},${lon}`;
  }
  return `https://www.google.com/maps?q=${encodeURIComponent(enderecoCompleto(l))}&output=embed&hl=pt-BR`;
}
