import { cp, mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
const raiz=new URL('../',import.meta.url);
await mkdir(new URL('dist/',raiz),{recursive:true});
await cp(new URL('apps/web/dist/',raiz),new URL('dist/',raiz),{recursive:true,force:true});
console.log(`Pacote da prévia preparado em ${fileURLToPath(new URL('dist/',raiz))}`);
