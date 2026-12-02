import { Asset } from 'expo-asset';
import { File } from 'expo-file-system';
export async function lerArquivoRede(modulo: number, _uf: string): Promise<unknown> {
  const asset = await Asset.fromModule(modulo).downloadAsync();
  return JSON.parse(await new File(asset.localUri ?? asset.uri).text());
}
