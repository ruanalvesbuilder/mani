import { createHash } from 'node:crypto';
import { readdir, readFile, writeFile, appendFile, copyFile, mkdir } from 'node:fs/promises';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const raiz = dirname(dirname(fileURLToPath(import.meta.url)));
const dist = join(raiz, 'apps/web/dist');
let html = await readFile(join(dist, 'index.html'), 'utf8');
const contrato = '<!-- Mani · bba2d1d2 · THESIS: acesso simples à saúde pública. OWN-WORLD: identidade Colheita, ameixa, terracota, folha e Rubik. STORY: descobrir, conferir, acessar. FIRST VIEWPORT: necessidades e Farmácia Popular. FORM: cinco abas familiares solicitadas pelo usuário. -->';
html = html.replace('lang="en"', 'lang="pt-BR"').replace('<body>', `<body>${contrato}`).replace('You need to enable JavaScript to run this app.', 'Ative o JavaScript para usar a Mani. Em emergência, ligue 192.');
html = html.replace('</head>', '<meta name="theme-color" content="#34283F"><meta name="description" content="Encontre serviços públicos de saúde, medicamentos e unidades de referência com fontes oficiais."><link rel="manifest" href="/manifest.webmanifest"></head>');
html = html.replace('</body>', '<script src="/registrar-sw.js" defer></script></body>');
html = html.replace('</head>', '<link rel="stylesheet" href="/interacao.css"></head>');
await writeFile(join(dist, 'index.html'), html);
await writeFile(join(dist,'interacao.css'), `[role="button"],[role="tab"]{touch-action:manipulation;transition:background-color 160ms ease-out,transform 160ms ease-out,opacity 160ms ease-out} [role="button"]:active,[role="tab"]:active{transform:scale(.975)} [role="button"]:focus-visible,[role="tab"]:focus-visible{outline:3px solid #B64F31;outline-offset:3px} @media(hover:hover){[role="button"]:hover{filter:brightness(.96)}} [id^="preferencia-"] input[role="switch"]{width:calc(100% + 16px)!important;height:calc(100% + 16px)!important;top:-8px!important;left:-8px!important}[id^="preferencia-"]:focus-within{outline:3px solid #B64F31;outline-offset:3px} @media(prefers-reduced-motion:reduce){[role="button"],[role="tab"]{transition:none;transform:none!important}[id^="preferencia-"] *{transition:none!important}}`);
await appendFile(join(dist,'interacao.css'), '\n'+await readFile(join(raiz,'apps/web/styles/contraste.css'),'utf8'));
await appendFile(join(dist,'interacao.css'), '\n'+await readFile(join(raiz,'apps/web/styles/superficies.css'),'utf8'));
await writeFile(join(dist, 'registrar-sw.js'), `if('serviceWorker' in navigator){navigator.serviceWorker.register('/sw.js').catch(()=>{/* Consulta online continua funcionando. */});}`);
await writeFile(join(dist, 'manifest.webmanifest'), JSON.stringify({ name: 'Mani — Sua saúde, mais perto', short_name: 'Mani', start_url: '/', display: 'standalone', background_color: '#FAF5EA', theme_color: '#34283F', lang: 'pt-BR', description: 'Serviços públicos de saúde em um só lugar.', icons: [{ src: '/icone-app.svg', sizes: 'any', type: 'image/svg+xml', purpose: 'any' }, { src: '/icone-app.png', sizes: '1024x1024', type: 'image/png', purpose: 'any' }] }));
await copyFile(join(raiz, 'apps/web/assets/brand/marca/icone-app.svg'), join(dist, 'icone-app.svg'));
await copyFile(join(raiz, 'apps/web/assets/brand/marca/icone-app.png'), join(dist, 'icone-app.png'));
await copyFile(join(raiz,'THIRD_PARTY_NOTICES.txt'),join(dist,'THIRD_PARTY_NOTICES.txt'));
await copyFile(join(raiz,'LICENSE'),join(dist,'LICENSE.txt'));
await copyFile(join(raiz,'NOTICE'),join(dist,'NOTICE.txt'));
// Arquivos estáveis de dados: atualização independente do bundle do aplicativo.
await mkdir(join(dist, 'dados/rede'), { recursive: true });
for (const uf of ['AC','AL','AP','AM','BA','CE','DF','ES','GO','MA','MT','MS','MG','PA','PB','PR','PE','PI','RJ','RN','RS','RO','RR','SC','SP','SE','TO']) {
  await copyFile(join(raiz, `data/rede/${uf}.mani`), join(dist, `dados/rede/${uf}.json`));
}
await copyFile(join(raiz, 'data/rede-metadata.json'), join(dist, 'dados/rede-metadata.json'));
// Nomes de arquivo, sem textos de busca, localização ou dados pessoais.
async function listar(pasta) {
  const itens = await readdir(pasta, { withFileTypes: true });
  const arquivos = await Promise.all(itens.map(i => i.isDirectory() ? listar(join(pasta, i.name)) : [join(pasta, i.name)]));
  return arquivos.flat();
}
const arquivos = (await listar(dist)).filter(p => p !== join(dist, 'sw.js') && !p.endsWith('.webm') && !p.endsWith('.mani') && !relative(dist,p).startsWith('dados') && !p.endsWith('_headers') && !p.endsWith('_redirects')).sort();
const hash = createHash('sha256');
for (const p of arquivos) hash.update(await readFile(p));
const versao = hash.digest('hex').slice(0, 12);
const urls = arquivos.map(p => '/' + relative(dist, p).replaceAll('\\', '/'));
await writeFile(join(dist, 'sw.js'), `const CACHE='mani-${versao}';const URLS=${JSON.stringify(urls)};
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(URLS)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('mani-')&&k!==CACHE&&k!=='mani-rede-pacotes-v1').map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==self.location.origin)return;
const path=new URL(e.request.url).pathname;
if(path.startsWith('/dados/')||path.endsWith('.mani')){e.respondWith(fetch(e.request));return;}
if(e.request.mode==='navigate'){e.respondWith(caches.open(CACHE).then(async c=>{const r=await c.match(URLS.includes(path)?path:'/index.html');return r?new Response(r.body,{status:200,headers:r.headers}):fetch(e.request);}));return;}
e.respondWith(caches.open(CACHE).then(c=>c.match(e.request)).then(r=>r||fetch(e.request)));});`);
await writeFile(join(dist, '_headers'), '/*\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: no-referrer\n  X-Frame-Options: DENY\n  Permissions-Policy: geolocation=(self), camera=(), microphone=()\n  Content-Security-Policy: default-src \'self\'; script-src \'self\'; style-src \'self\' \'unsafe-inline\'; img-src \'self\' data:; media-src \'self\'; font-src \'self\' data:; connect-src \'self\'; frame-src https://www.openstreetmap.org https://www.google.com;  worker-src \'self\'; frame-ancestors \'none\'; base-uri \'self\'; object-src \'none\'\n/sw.js\n  Cache-Control: no-cache\n/index.html\n  Cache-Control: no-cache\n');
await writeFile(join(dist, '_redirects'), '/* /index.html 200\n');
console.log(`Web preparada em pt-BR, com cache offline ${versao}.`);
