import { PacoteRede, redeMetadata, validarPacoteRede } from './rede-domain';

export const CACHE_REDE='mani-rede-pacotes-v1';
const versoes=new Map<string,number>();
const operacoes=new Map<string,Promise<void>>();
function alterar(uf:string,acao:()=>Promise<void>){
  const proxima=(operacoes.get(uf)??Promise.resolve()).catch(()=>{}).then(acao);
  operacoes.set(uf,proxima);
  return proxima;
}
const chave=(uf:string)=>new URL(`/__mani_offline__/${uf}`,location.origin).href;
const esperado=(uf:string)=>{
  const controle=redeMetadata.estados[uf as keyof typeof redeMetadata.estados];
  if(!controle)throw new Error('Escolha um estado válido.');
  return controle;
};
const hash=async(bytes:ArrayBuffer)=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes))).map(n=>n.toString(16).padStart(2,'0')).join('');

async function conferir(resposta:Response,uf:string,sha:string):Promise<PacoteRede>{
  const bytes=await resposta.arrayBuffer();
  if(!/^[a-f0-9]{64}$/.test(sha)||await hash(bytes)!==sha)throw new Error('O pacote não passou na conferência de integridade.');
  return validarPacoteRede(JSON.parse(new TextDecoder().decode(bytes)),uf);
}

export async function pacoteSalvo(uf:string){
  esperado(uf);
  const cache=await caches.open(CACHE_REDE),resposta=await cache.match(chave(uf));
  if(!resposta)return undefined;
  const sha=resposta.headers.get('X-Mani-SHA256')??'';
  const bytes=Number(resposta.headers.get('X-Mani-Bytes'));
  const pacote=await conferir(resposta,uf,sha);
  return {pacote,sha256:sha,bytes,atual:sha===esperado(uf).sha256};
}

// Só substitui a entrada depois de baixar, conferir bytes e validar o pacote.
// Falha de rede/integridade/espaço preserva a entrada anterior do CacheStorage.
export async function baixarPacote(uf:string,uri:string,exigirSalvar=true){
  const controle=esperado(uf),versao=versoes.get(uf)??0;
  let falha:unknown;
  for(const url of [`/dados/rede/${uf}.json`,uri]){
    try{
      const resposta=await fetch(url,{cache:'no-store'});
      if(!resposta.ok)throw new Error('Não foi possível baixar o pacote.');
      const bytes=await resposta.arrayBuffer();
      if(bytes.byteLength!==controle.bytes)throw new Error('Download incompleto ou versão diferente da publicada.');
      const pacote=await conferir(new Response(bytes),uf,controle.sha256);
      try{
        await alterar(uf,async()=>{
          const cache=await caches.open(CACHE_REDE);
          if((versoes.get(uf)??0)!==versao)throw new Error('Download cancelado pela remoção do pacote.');
          await cache.put(chave(uf),new Response(bytes,{headers:{'Content-Type':'application/json','X-Mani-SHA256':controle.sha256,'X-Mani-Bytes':String(bytes.byteLength)}}));
        });
      }catch(erro){if(exigirSalvar)throw erro;}
      return pacote;
    }catch(erro){falha=erro;}
  }
  throw falha instanceof Error?falha:new Error('Não foi possível baixar o pacote.');
}

export async function removerPacote(uf:string){
  esperado(uf);
  versoes.set(uf,(versoes.get(uf)??0)+1);
  await alterar(uf,async()=>{await (await caches.open(CACHE_REDE)).delete(chave(uf));});
}
