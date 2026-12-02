import * as SQLite from 'expo-sqlite';
import { preferenciasLeitura,PreferenciasLeitura } from './leitura-preferencias';

const banco = SQLite.openDatabaseAsync('mani.db');
async function obterBanco() {
  const db = await banco;
  await db.execAsync('CREATE TABLE IF NOT EXISTS preferencias (chave TEXT PRIMARY KEY NOT NULL, valor TEXT NOT NULL)');
  return db;
}
export async function lerSalvos(): Promise<string[]> {
  const db = await obterBanco();
  const registro = await db.getFirstAsync<{ valor: string }>('SELECT valor FROM preferencias WHERE chave = ?', 'unidades-salvas');
  if (!registro) return [];
  const parsed: unknown = JSON.parse(registro.valor);
  return Array.isArray(parsed) ? parsed.filter((v): v is string => typeof v === 'string' && v.startsWith('mt-')) : [];
}
export async function gravarSalvos(ids: string[]) {
  const db = await obterBanco();
  await db.runAsync('INSERT OR REPLACE INTO preferencias (chave, valor) VALUES (?, ?)', 'unidades-salvas', JSON.stringify(ids));
}
export async function lerLeitura():Promise<PreferenciasLeitura>{
  const db=await obterBanco();
  const registro=await db.getFirstAsync<{valor:string}>('SELECT valor FROM preferencias WHERE chave = ?','leitura');
  return preferenciasLeitura(registro?JSON.parse(registro.valor):undefined);
}
export async function gravarLeitura(valor:PreferenciasLeitura){
  const db=await obterBanco();
  await db.runAsync('INSERT OR REPLACE INTO preferencias (chave, valor) VALUES (?, ?)','leitura',JSON.stringify(preferenciasLeitura(valor)));
}
