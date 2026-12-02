export type Medicamento = {
  id: string; principio_ativo: string; nomes_comerciais: string[];
  programa: string; apresentacao: string; fonte: string; atualizado_em: string;
  tipo?: string;
};
export type Unidade = {
  id: string; nome: string; municipio: string; uf: string; endereco: string;
  telefone: string; latitude: number | null; longitude: number | null;
  tipos_acidente: string[]; fonte: string; atualizado_em: string;
  fonte_pagina?: number; coordenadas_status?: string;
  coordenadas_fonte?: string; coordenadas_consultado_em?: string; coordenadas_atualizado_em?: string | null;
};
export type Coordenadas = { latitude: number; longitude: number };

export function normalizar(texto: string): string {
  return texto.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
}

export function distanciaEdicao(a: string, b: string): number {
  let anterior = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const atual = [i];
    for (let j = 1; j <= b.length; j++) {
      atual[j] = Math.min(atual[j - 1] + 1, anterior[j] + 1, anterior[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
    anterior = atual;
  }
  return anterior[b.length];
}

export function buscarMedicamentos(dados: Medicamento[], consulta: string): Medicamento[] {
  const termos = normalizar(consulta).slice(0, 100).split(' ').filter(Boolean);
  if (!termos.length) return dados;
  return dados.map(item => {
    const texto = normalizar([item.apresentacao, item.principio_ativo, ...item.nomes_comerciais].join(' '));
    const palavras = texto.split(' ');
    let pontuacao = 0;
    for (const termo of termos) {
      if (palavras.some(p => p === termo)) continue;
      if (palavras.some(p => p.startsWith(termo))) { pontuacao += 1; continue; }
      if (termo.length >= 5 && palavras.some(p => distanciaEdicao(p, termo) <= (termo.length >= 8 ? 2 : 1))) { pontuacao += 3; continue; }
      return { item, pontuacao: Infinity };
    }
    return { item, pontuacao };
  }).filter(r => Number.isFinite(r.pontuacao)).sort((a, b) => a.pontuacao - b.pontuacao || a.item.apresentacao.localeCompare(b.item.apresentacao, 'pt-BR')).map(r => r.item);
}

export function distanciaKm(a: Coordenadas, b: Coordenadas): number {
  const rad = (n: number) => n * Math.PI / 180;
  const dLat = rad(b.latitude - a.latitude), dLon = rad(b.longitude - a.longitude);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(rad(a.latitude)) * Math.cos(rad(b.latitude)) * Math.sin(dLon / 2) ** 2;
  return 6371 * 2 * Math.asin(Math.sqrt(Math.min(1, h)));
}

export function filtrarUnidades(dados: Unidade[], tipo: string, municipio = '', local?: Coordenadas) {
  return dados.filter(u => (!tipo || u.tipos_acidente.includes(tipo)) && normalizar(u.municipio).includes(normalizar(municipio)))
    .map(u => ({ ...u, distancia: local && u.latitude !== null && u.longitude !== null ? distanciaKm(local, { latitude: u.latitude, longitude: u.longitude }) : null }))
    .sort((a, b) => (a.distancia ?? Infinity) - (b.distancia ?? Infinity) || a.municipio.localeCompare(b.municipio, 'pt-BR'));
}

export function rotaEndereco(u: Unidade): string {
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(`${u.endereco}, ${u.municipio}, ${u.uf}, Brasil`)}`;
}

export function telefoneUri(telefone: string): string {
  return `tel:${telefone.replace(/[^0-9+]/g, '')}`;
}

export function dataBrasileira(data: string): string {
  return data.split('-').reverse().join('/');
}

export function formatarDistancia(km: number): string {
  return `${km.toLocaleString('pt-BR', { maximumFractionDigits: km < 10 ? 1 : 0 })} km em linha reta`;
}
