import { cp, mkdir, rm } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { basename,dirname,resolve } from 'node:path';
const raiz=new URL('../',import.meta.url);
const destino=fileURLToPath(new URL('dist/',raiz));
// Limpar somente a saída gerada deste projeto, após verificar o caminho absoluto.
if(dirname(resolve(destino))!==resolve(fileURLToPath(raiz))||basename(destino)!=='dist')throw new Error('Destino de publicação fora da pasta de saída autorizada.');
await rm(destino,{recursive:true,force:true});
await mkdir(destino,{recursive:true});
await cp(new URL('apps/web/dist/',raiz),destino,{recursive:true,force:true});
console.log(`Pacote da prévia preparado em ${destino}`);
