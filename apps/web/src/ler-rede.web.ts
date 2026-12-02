import { Asset } from 'expo-asset';
export async function lerArquivoRede(modulo: number, uf: string): Promise<unknown> {
  try {
    const atual = await fetch(`/dados/rede/${uf}.json`, { cache:'no-store' });
    if (atual.ok) return await atual.json();
  } catch { /* Usa o pacote incluído ou o cache offline. */ }
  const uri = Asset.fromModule(modulo).uri;
  const resposta = await fetch(uri);
  if (!resposta.ok) throw new Error('Não foi possível carregar a base regional.');
  return resposta.json();
}
