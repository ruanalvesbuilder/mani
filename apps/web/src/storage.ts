// Web: só preferências e IDs de unidades públicas. Nenhuma busca ou localização é persistida.
import { preferenciasLeitura,PreferenciasLeitura } from './leitura-preferencias';
export async function lerLeitura():Promise<PreferenciasLeitura>{
  const valor=globalThis.localStorage?.getItem('mani.leitura');
  return preferenciasLeitura(valor?JSON.parse(valor):undefined);
}
export async function gravarLeitura(valor:PreferenciasLeitura){
  globalThis.localStorage.setItem('mani.leitura',JSON.stringify(preferenciasLeitura(valor)));
}
export async function lerSalvos(): Promise<string[]> {
  const valor = globalThis.localStorage?.getItem('mani.unidades-salvas');
  if (!valor) return [];
  const parsed: unknown = JSON.parse(valor);
  return Array.isArray(parsed) ? parsed.filter((v): v is string => typeof v === 'string' && v.startsWith('mt-')) : [];
}
export async function gravarSalvos(ids: string[]): Promise<void> {
  globalThis.localStorage.setItem('mani.unidades-salvas', JSON.stringify(ids));
}
