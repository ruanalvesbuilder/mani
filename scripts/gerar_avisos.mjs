// Inventário da árvore de produção instalada; não afirma incorporação dos candidatos do roadmap.
import { execFileSync } from 'node:child_process';
import { readFile,readdir,writeFile } from 'node:fs/promises';
import { dirname,join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
const raiz=dirname(dirname(fileURLToPath(import.meta.url)));
const projeto=JSON.parse(await readFile(join(raiz,'package.json'),'utf8'));
if(typeof projeto.license!=='string'||!projeto.license.trim())throw new Error('Licença do código próprio ausente em package.json.');
const conferir=process.argv.includes('--check');
if(process.argv.slice(2).some(a=>a!=='--check'))throw new Error('Uso: node scripts/gerar_avisos.mjs [--check]');
// Manifesto ausente ou inválido deve falhar, não apagar silenciosamente atribuições.
const origens=JSON.parse(await readFile(join(raiz,'licenses/origens.json'),'utf8'));
const lista=process.platform==='win32'
 ? execFileSync(process.env.ComSpec??'cmd.exe',['/d','/s','/c','npm ls --omit=dev --all --parseable'],{cwd:raiz,encoding:'utf8'})
 : execFileSync('npm',['ls','--omit=dev','--all','--parseable'],{cwd:raiz,encoding:'utf8'});
const pacotes=[],vistos=new Set();
for(const pasta of lista.trim().split(/\r?\n/)){
 if(pasta===raiz||!pasta.includes('node_modules'))continue;
 const p=JSON.parse(await readFile(join(pasta,'package.json'),'utf8'));
 if(p.name==='@mani/app')continue;
 const chave=`${p.name}@${p.version}`;if(vistos.has(chave))continue;vistos.add(chave);
 const arquivos=(await readdir(pasta)).filter(n=>/^(LICENSE|LICENCE|COPYING|NOTICE)(?:$|[._-])/i.test(n));
 const textos=[];
 for(const arquivo of arquivos){try{textos.push({arquivo,texto:await readFile(join(pasta,arquivo),'utf8')});}catch{/* Diretórios não são textos de licença. */}}
 if(!textos.length&&origens[chave]){
   const origem=origens[chave],raw=await readFile(join(raiz,origem.arquivo));
   if(createHash('sha256').update(raw).digest('hex')!==origem.sha256)throw new Error('Aviso de licença alterado: '+chave);
   textos.push({arquivo:origem.arquivo,texto:`Fonte: ${origem.fonte}\n\n${raw.toString('utf8')}`});
 }
 pacotes.push({nome:p.name,versao:p.version,licenca:typeof p.license==='string'?p.license:JSON.stringify(p.license??'Não declarada'),textos});
}
pacotes.sort((a,b)=>a.nome.localeCompare(b.nome)||a.versao.localeCompare(b.versao));
const faltantes=pacotes.filter(p=>!p.textos.length).map(p=>`${p.nome}@${p.versao}`);
let texto=`Mani — avisos das dependências de produção\n\nCódigo próprio: ${projeto.license} © 2026 Ruan Alves. Cada dependência mantém sua licença.\nInventário gerado da árvore npm instalada (inclusive ferramentas transitivas do Expo); não é uma lista exata do código incluído em cada bundle.\nOs 20 candidatos pesquisados no roadmap não foram incorporados por esta pesquisa.\n\n`;
for(const p of pacotes){texto+=`\n${'='.repeat(72)}\n${p.nome}@${p.versao} — ${p.licenca}\n`;texto+=p.textos.map(t=>`\n[${t.arquivo}]\n${t.texto}`).join('\n')||'Arquivo de licença não encontrado no pacote instalado; conferir a origem antes de redistribuir este pacote isoladamente.\n';}
texto+='\nRubik — fonte distribuída no kit Colheita\n\n'+await readFile(join(raiz,'apps/web/assets/brand/tipografia/LICENCA.txt'),'utf8');
const saidas={
 'THIRD_PARTY_NOTICES.txt':texto,
 'docs/DEPENDENCIAS.json':JSON.stringify({gerador:'scripts/gerar_avisos.mjs',pacotes:pacotes.map(({textos,...p})=>({...p,avisos:textos.map(t=>t.arquivo)})),sem_arquivo_de_licenca:faltantes},null,2)+'\n',
};
if(conferir){
  const diferentes=[];
  for(const [nome,esperado] of Object.entries(saidas)){
    let atual;try{atual=await readFile(join(raiz,nome),'utf8');}catch(erro){if(erro.code!=='ENOENT')throw erro;}
    if(atual?.replace(/\r\n/g,'\n')!==esperado.replace(/\r\n/g,'\n'))diferentes.push(nome);
  }
  if(diferentes.length)throw new Error('Avisos desatualizados: '+diferentes.join(', ')+'. Execute npm run avisos:gerar no ambiente de referência e revise o diff.');
}else{
  for(const [nome,conteudo] of Object.entries(saidas))await writeFile(join(raiz,nome),conteudo);
}
console.log(JSON.stringify({pacotes:pacotes.length,sem_arquivo_de_licenca:faltantes}));
