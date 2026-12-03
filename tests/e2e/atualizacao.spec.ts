import {expect,test} from '@playwright/test';
import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {resolve,extname,sep} from 'node:path';
// Instalação fria, troca de worker e navegação offline são fases reais distintas.
test.describe.configure({timeout:60000});

async function servidor(){
 const raiz=resolve('apps/web/dist');let nova=false,falhar=false;
 const tipos:Record<string,string>={'.js':'application/javascript','.css':'text/css','.json':'application/json','.mani':'application/json','.ttf':'font/ttf','.svg':'image/svg+xml','.png':'image/png','.txt':'text/plain','.webm':'video/webm','.ico':'image/x-icon'};
 const server=createServer(async(req,res)=>{
  try{
   let path=decodeURIComponent(new URL(req.url??'/','http://localhost').pathname);
   if(path==='/assets/versao-anterior.js'){
     res.writeHead(nova?404:200,{'Content-Type':'application/javascript','Cache-Control':'no-store'});
     res.end(nova?'Não publicado na versão nova':'/* asset exclusivo da versão anterior */');return;
   }
   if(path==='/falha-atualizacao.js'){res.writeHead(503);res.end('Falha controlada no teste');return;}
   if(!extname(path))path='/index.html';
   const arquivo=resolve(raiz,'.'+path);
   if(!arquivo.startsWith(raiz+sep)){res.writeHead(404);res.end();return;}
   let bytes=await readFile(arquivo);
   if(path==='/sw.js'){
     let s=bytes.toString();
     if(nova){s=s.replace(/CACHE='mani-[a-f0-9]{12}'/,"CACHE='mani-fffffffffff2'");if(falhar)s=s.replace('const URLS=[','const URLS=["/falha-atualizacao.js",');}
     else s=s.replace('const URLS=[','const URLS=["/assets/versao-anterior.js",');
     bytes=Buffer.from(s);
   }
   res.writeHead(200,{'Content-Type':tipos[extname(path)]??'text/html','Cache-Control':'no-store'});res.end(bytes);
  }catch{res.writeHead(404);res.end();}
 });
 await new Promise<void>(resolve=>server.listen(0,'127.0.0.1',resolve));
 const endereco=server.address();if(!endereco||typeof endereco==='string')throw new Error('Porta não disponível');
 return {url:`http://127.0.0.1:${endereco.port}`,mudar:(erro=false)=>{nova=true;falhar=erro;},fechar:()=>new Promise<void>((resolve,reject)=>{
   // Depois de fechar a página, o worker ainda pode manter conexões da origem.
   // Parar novas aceitações antes de encerrar as conexões desta fixture isolada.
   server.close(erro=>erro?reject(erro):resolve());server.closeAllConnections();
 })};
}

test('nova versão preserva conversa até reabrir e mantém pacote regional offline',async({page,context},info)=>{
 const s=await servidor();
 try{
  await page.goto(s.url+'/farmacias?uf=MT');
  await expect(page.getByText('Pacote salvo neste navegador.',{exact:false})).toBeVisible();
  await page.evaluate(async()=>{await navigator.serviceWorker.ready;});await page.reload();
  await page.getByRole('tab',{name:'Perfil',exact:true}).click();
  await page.getByRole('switch',{name:'Mais contraste',exact:true}).click();
  await expect(page.getByRole('switch',{name:'Mais contraste',exact:true})).toBeChecked();
  await page.getByRole('tab',{name:'Mani',exact:true}).click();
  await page.getByRole('textbox',{name:'Mensagem para a Mani'}).fill('Cuiabá MT');
  await page.getByRole('button',{name:'Enviar mensagem',exact:true}).click();
  await page.getByRole('tab',{name:'Perfil',exact:true}).click();
  await page.getByRole('button',{name:/Fontes e atualização/}).click();
  s.mudar();await page.getByRole('button',{name:'Procurar nova versão do aplicativo',exact:true}).click();
  await expect(page.getByText('Nova versão disponível neste navegador.',{exact:true})).toBeVisible({timeout:15000});
  expect(await page.evaluate(()=>fetch('/assets/versao-anterior.js').then(r=>r.text()))).toBe('/* asset exclusivo da versão anterior */');
  await page.getByRole('tab',{name:'Mani',exact:true}).click();
  await expect(page.getByText('Encontrei Cuiabá, MT.',{exact:false})).toBeVisible();
  await page.screenshot({path:`artifacts/nova-versao-${info.project.name}.png`});
  const anterior=page.viewportSize();
  if(info.project.name==='desktop'){
    await page.setViewportSize({width:320,height:240});
    const dock=page.locator('#mani-dock');
    try{await expect(dock).toBeVisible({timeout:10000});}
    catch(erro){
      console.log('Estado do reflow no teste de atualização',await page.evaluate(()=>({largura:innerWidth,altura:innerHeight,dock:document.querySelector('#mani-dock')?.getBoundingClientRect().toJSON(),listas:document.querySelectorAll('[role="tablist"]').length})));
      throw erro;
    }
    await expect.poll(()=>dock.evaluate(el=>el.getBoundingClientRect().bottom)).toBeLessThanOrEqual(241);
    const fechar=await page.getByRole('button',{name:'Adiar atualização',exact:true}).boundingBox();
    expect(fechar!.y).toBeGreaterThanOrEqual(0);expect(fechar!.y+fechar!.height).toBeLessThanOrEqual(240);
  }
  await page.getByRole('button',{name:'Adiar atualização',exact:true}).click();
  if(anterior)await page.setViewportSize(anterior);
  await expect(page.getByText('Encontrei Cuiabá, MT.',{exact:false})).toBeVisible();
  await expect(page.getByText('Nova versão disponível neste navegador.',{exact:true})).toHaveCount(0);
  await page.getByRole('tab',{name:'Perfil',exact:true}).click();
  await page.getByRole('button',{name:/Fontes e atualização/}).click();
  await Promise.all([page.waitForEvent('load'),page.getByRole('button',{name:'Reabrir e atualizar',exact:true}).click()]);
  await page.getByRole('tab',{name:'Mani',exact:true}).click();
  await expect(page.getByText('Encontrei Cuiabá, MT.',{exact:false})).toHaveCount(0);
  await page.getByRole('tab',{name:'Perfil',exact:true}).click();
  await expect(page.getByRole('switch',{name:'Mais contraste',exact:true})).toBeChecked();
  await context.setOffline(true);await page.goto(s.url+'/farmacias?uf=MT');
  await expect(page.getByText('Pacote salvo neste navegador.',{exact:false})).toBeVisible();
  const cachesSalvos=await page.evaluate(()=>caches.keys());
  expect(cachesSalvos).toContain('mani-rede-pacotes-v1');expect(cachesSalvos).toContain('mani-fffffffffff2');
  expect(cachesSalvos.filter(k=>/^mani-[a-f0-9]{12}$/.test(k))).toHaveLength(2);
 }finally{await context.setOffline(false);await page.close();await test.step('encerrar servidor isolado de atualização',()=>s.fechar());}
});

test('instalação incompleta preserva a versão anterior para consulta offline',async({page,context})=>{
 const s=await servidor();
 try{
  await page.goto(s.url+'/fontes');await page.evaluate(async()=>{await navigator.serviceWorker.ready;});await page.reload();
  s.mudar(true);await page.getByRole('button',{name:'Procurar nova versão do aplicativo',exact:true}).click();
  await expect(page.getByText('Não foi possível concluir a verificação ou instalação.',{exact:false})).toBeVisible({timeout:15000});
  expect(await page.evaluate(()=>caches.keys())).not.toContain('mani-fffffffffff2');
  await context.setOffline(true);await page.goto(s.url+'/buscar');
  await page.getByRole('textbox',{name:'Nome ou princípio ativo'}).fill('losartana');
  await expect(page.getByText('1 item encontrado',{exact:true})).toBeVisible();
 }finally{await context.setOffline(false);await page.close();await test.step('encerrar servidor isolado de atualização',()=>s.fechar());}
});
