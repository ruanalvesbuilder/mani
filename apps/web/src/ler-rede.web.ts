import { Asset } from 'expo-asset';
import { baixarPacote, pacoteSalvo } from './pacote-offline-web';
import { validarPacoteRede } from './rede-domain';
export async function lerArquivoRede(modulo: number, uf: string): Promise<unknown> {
  // HTTP em rede local/navegador sem Web Crypto: consulta online continua,
  // mas não anunciar armazenamento offline conferido por hash.
  if(!globalThis.crypto?.subtle){
    const resposta=await fetch(Asset.fromModule(modulo).uri);
    if(!resposta.ok)throw new Error('Não foi possível carregar a base regional.');
    return validarPacoteRede(await resposta.json(),uf);
  }
  try {
    return await baixarPacote(uf,Asset.fromModule(modulo).uri,false);
  } catch {
    const salvo=await pacoteSalvo(uf);
    if(salvo)return salvo.pacote;
    throw new Error('Não foi possível carregar este estado. Conecte-se para baixar o pacote.');
  }
}
