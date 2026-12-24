import {aguardarDados,gerenciarDados} from './support/dados-aparelho';

async function escolher(page:import('@playwright/test').Page,label:string,valor:string){
 await page.getByRole('combobox',{name:label}).click();
 const nome=label==='Estado'?new RegExp('^'+valor+' ·'):({'1':'Janeiro','2':'Fevereiro','9':'Setembro'} as Record<string,string>)[valor];
 await page.getByRole('dialog').getByRole('button',{name:nome,exact:typeof nome==='string'}).click();
}
import { expect, test } from '@playwright/test';
import redeMetadata from '../../data/rede-metadata.json';
import { readFileSync } from 'node:fs';
import type { Route } from '@playwright/test';
import { nomeLegivel } from '../../apps/web/src/rede-domain';

test('ficha mantém endereço e contato quando o mapa fica offline',async({page,context},info)=>{
 const local=JSON.parse(readFileSync('data/rede/MT.mani','utf-8')).farmacias.find((f:{telefone:string|null})=>f.telefone);
 await page.goto(`/local/MT/${local.id}`,{waitUntil:'domcontentloaded'});
 await expect(page.getByRole('heading',{level:1,name:nomeLegivel(local.nome),exact:true})).toBeVisible();
 await page.evaluate(async()=>{await navigator.serviceWorker.ready;});
 await context.setOffline(true);
 await expect(page.getByText('O navegador informa falta de conexão.',{exact:false})).toBeVisible();
 await expect(page.locator('iframe')).toHaveCount(0);
 await expect(page.getByText(local.endereco,{exact:false}).first()).toBeVisible();
 await expect(page.getByRole('button',{name:`Ligar: ${local.telefone}`,exact:true})).toBeEnabled();
 await page.reload();
 await expect(page.getByText('O navegador informa falta de conexão.',{exact:false})).toBeVisible();
 await page.screenshot({path:`artifacts/mapa-offline-${info.project.name}.png`,fullPage:true});
 await context.setOffline(false);
 await expect(page.locator('iframe')).toHaveCount(1);
});

test('mapa lento pode ser recarregado sem afirmar sucesso do provedor',async({page})=>{
 await page.clock.install();
 const pedidos:Route[]=[];
 await page.route(/https:\/\/(www\.google\.com\/maps|www\.openstreetmap\.org\/export\/embed\.html)/,route=>{pedidos.push(route);});
 const local=JSON.parse(readFileSync('data/rede/MT.mani','utf-8')).farmacias[0];
 try{
   await page.goto(`/local/MT/${local.id}`,{waitUntil:'domcontentloaded'});
   const mapa=page.getByTitle(`Mapa de ${local.nome}`,{exact:true});
   await mapa.scrollIntoViewIfNeeded();
   await expect.poll(()=>pedidos.length).toBeGreaterThanOrEqual(1);
   await page.clock.fastForward(12100);
   await expect(page.getByText('Ainda não recebemos o carregamento do mapa.',{exact:false})).toBeVisible();
   await page.getByRole('button',{name:'Tentar carregar mapa novamente',exact:true}).click();
   await expect.poll(()=>pedidos.length).toBeGreaterThanOrEqual(2);
   await pedidos[1].fulfill({status:503,contentType:'text/html',body:'<p>Provedor de mapa indisponível no teste.</p>'});
   await expect(page.getByText('Se o mapa não aparecer, tente novamente ou continue pelo endereço da ficha.',{exact:true})).toBeVisible();
   await expect(page.getByRole('button',{name:'Traçar rota',exact:true})).toBeEnabled();
   await expect(page.getByText(local.endereco,{exact:false}).first()).toBeVisible();
 }finally{for(const pedido of pedidos)try{await pedido.abort();}catch{/* Pedido já finalizado ou cancelado pela recarga. */}}
});

test('preferências ampliam leitura, mudam contraste e persistem juntas',async({page})=>{
 await page.emulateMedia({colorScheme:'light'});
 await page.goto('/perfil');
 const grande=page.getByRole('switch',{name:'Letra grande',exact:true}),contraste=page.getByRole('switch',{name:'Mais contraste',exact:true});
 await expect(grande).toBeEnabled();
 const alvo=await grande.boundingBox();expect(alvo!.height).toBeGreaterThanOrEqual(44);expect(alvo!.width).toBeGreaterThanOrEqual(44);
 await grande.click();await contraste.click();
 const texto=page.getByText('Você não precisa de conta para buscar informação pública de saúde.',{exact:true});
 await expect(texto).toHaveCSS('font-size','21.25px');
 await expect(contraste).toBeChecked();
 await expect(texto).toHaveCSS('color','rgb(52, 40, 63)');
 await expect(page.getByRole('heading',{level:1,name:/Seu espaço na Mani/})).toHaveCSS('color','rgb(36, 27, 45)');
 await expect.poll(()=>page.evaluate(()=>JSON.parse(localStorage.getItem('mani.leitura')??'{}'))).toEqual({letraGrande:true,altoContraste:true});
 await page.reload();await expect(grande).toBeChecked();await expect(contraste).toBeChecked();
 await expect(texto).toHaveCSS('font-size','21.25px');
 await grande.click();await contraste.click();
 await expect(texto).toHaveCSS('font-size','17px');
});

test('falha ao guardar leitura mantém ajuste apenas na sessão',async({page})=>{
 await page.addInitScript(()=>{
   const gravar=Storage.prototype.setItem;
   Storage.prototype.setItem=function(chave,valor){if(chave==='mani.leitura')throw new DOMException('Sem espaço','QuotaExceededError');gravar.call(this,chave,valor);};
 });
 await page.goto('/perfil');
 const grande=page.getByRole('switch',{name:'Letra grande',exact:true});
 await expect(grande).toBeEnabled();await grande.click();
 await expect(grande).toBeChecked();
 await expect(page.getByText('O ajuste está ativo nesta sessão, mas não conseguimos guardá-lo neste dispositivo.',{exact:true})).toBeVisible();
 const fechar=await page.getByRole('button',{name:'Fechar mensagem',exact:true}).boundingBox();
 const menu=await page.getByRole('tab',{name:'Início',exact:true}).boundingBox();
 if(menu!.y>fechar!.y)expect(fechar!.y+fechar!.height).toBeLessThanOrEqual(menu!.y);
 await page.reload();await expect(grande).not.toBeChecked();
});

test('texto ampliado mantém busca e ficha sem corte horizontal em 320 px',async({page},info)=>{
 await page.addInitScript(()=>localStorage.setItem('mani.leitura',JSON.stringify({letraGrande:true,altoContraste:true})));
 await page.emulateMedia({colorScheme:'dark'});
 await page.setViewportSize({width:320,height:740});
 await page.goto('/buscar');
 const campo=page.getByRole('textbox',{name:'Nome ou princípio ativo'});
 await expect(campo).toHaveCSS('font-size','21.25px');await campo.fill('hidroclorotiazida');
 await page.getByRole('button').filter({hasText:'hidroclorotiazida'}).first().click();
 const titulo=page.getByRole('heading',{level:1,name:/hidroclorotiazida/});
 await expect(titulo).toBeVisible();
 expect(await titulo.evaluate(el=>el.scrollWidth<=el.clientWidth+1)).toBe(true);
 const checklist=page.getByRole('checkbox',{name:/Documento oficial com foto e CPF/});
 await checklist.click();await expect(checklist).toBeChecked();
 const abas=page.getByRole('tab');await expect(abas).toHaveCount(5);
 for(const aba of await abas.all()){
   const caixa=await aba.boundingBox();expect(caixa!.x).toBeGreaterThanOrEqual(0);expect(caixa!.x+caixa!.width).toBeLessThanOrEqual(321);
   const rotulo=await aba.getByText(await aba.getAttribute('aria-label')??'',{exact:true}).boundingBox();
   expect(rotulo!.x).toBeGreaterThanOrEqual(caixa!.x-1);expect(rotulo!.x+rotulo!.width).toBeLessThanOrEqual(caixa!.x+caixa!.width+1);
 }
 await page.screenshot({path:`artifacts/leitura-grande-${info.project.name}.png`,fullPage:true});
 await page.getByRole('tab',{name:'Mani',exact:true}).click();
 const mensagem=page.getByRole('textbox',{name:'Mensagem para a Mani'});
 await expect(mensagem).toHaveCSS('font-size','21.25px');await mensagem.fill('Preciso de um remédio');
 await page.getByRole('button',{name:'Enviar mensagem',exact:true}).click();
 await expect(mensagem).toHaveValue('');
});

test('menu lateral permite alcançar Perfil em janela baixa com letra grande',async({page})=>{
 await page.addInitScript(()=>localStorage.setItem('mani.leitura',JSON.stringify({letraGrande:true,altoContraste:true})));
 await page.setViewportSize({width:1200,height:600});await page.goto('/');
 await page.getByRole('tab',{name:'Perfil',exact:true}).click();
 await expect(page.getByRole('tab',{name:'Perfil',exact:true})).toHaveAttribute('aria-selected','true');
 await expect(page.getByRole('heading',{level:1,name:/Seu espaço na Mani/})).toBeVisible();
 await expect(page.getByRole('switch',{name:'Letra grande',exact:true})).toBeChecked();
 await page.setViewportSize({width:1440,height:900});
 await page.screenshot({path:`artifacts/preferencias-leitura-${test.info().project.name}.png`,fullPage:true});
});

test('medicamento acompanha escolha da farmácia, recarga e preparo explícito',async({page},info)=>{
  await page.addInitScript(()=>{
    Object.defineProperty(navigator,'share',{value:undefined,configurable:true});
    Object.defineProperty(navigator,'clipboard',{value:undefined,configurable:true});
  });
  await page.goto('/medicamento/pfpb-losartana-potassica-50mg');
  await page.getByRole('button',{name:'Encontrar farmácias na minha região',exact:true}).click();
  await expect(page.getByRole('heading',{name:'Você procura',exact:true}).locator('..').getByText('losartana potássica 50mg',{exact:true})).toBeVisible();
  await escolher(page,'Estado','MT');
  await page.getByRole('textbox',{name:'Município',exact:true}).fill('Rondonópolis');
  if(info.project.name==='desktop')await page.getByRole('button',{name:'Ver ficha completa',exact:true}).click();
  else await page.getByRole('button').filter({hasText:/Rondon[oó]polis ·/i}).first().click();
  await expect(page).toHaveURL(/medicamentoId=pfpb-losartana-potassica-50mg/);
  await expect(page.getByRole('heading',{name:'Você procura',exact:true}).locator('..').getByText('losartana potássica 50mg',{exact:true})).toBeVisible();
  await expect(page.getByRole('heading',{name:'Antes de sair',exact:true})).toBeVisible();
  await expect(page.getByRole('checkbox',{name:/Receita médica dentro da validade/})).toBeVisible();
  await expect(page.getByText('O estoque deste item não foi confirmado.',{exact:false})).toBeVisible();
  await page.reload();
  await expect(page.getByRole('heading',{name:'Você procura',exact:true}).locator('..').getByText('losartana potássica 50mg',{exact:true})).toBeVisible();
  await page.screenshot({path:`artifacts/percurso-${info.project.name}.png`,fullPage:true});
  await page.getByRole('button',{name:'Compartilhar ficha',exact:true}).click();
  const campo=page.getByRole('textbox',{name:'Texto público da ficha para copiar'});
  await expect(campo).not.toHaveValue(/Item em consulta/);
  await page.getByRole('button',{name:'Compartilhar preparo da retirada',exact:true}).click();
  await expect(campo).toHaveValue(/Item em consulta: losartana potássica 50mg/);
  await expect(campo).toHaveValue(/Estoque NÃO confirmado/);
  await expect(campo).toHaveValue(/Receita médica dentro da validade/);
  await expect(campo).toHaveValue(/Regras: https:/);
});

test('vínculo de absorvente preserva documentos e item desconhecido não inventa checklist',async({page})=>{
  const farmacia=JSON.parse(readFileSync('data/rede/MT.mani','utf-8')).farmacias[0];
  await page.goto(`/local/MT/${farmacia.id}?medicamentoId=pfpb-absorvente-higienico`);
  await expect(page.getByRole('checkbox',{name:/Autorização do Programa Dignidade Menstrual/})).toBeVisible();
  await expect(page.getByRole('checkbox',{name:/Receita médica dentro da validade/})).toHaveCount(0);
  await page.goto(`/local/MT/${farmacia.id}?medicamentoId=item-desconhecido`);
  await expect(page.getByText('Item não encontrado no catálogo instalado.',{exact:false})).toBeVisible();
  await expect(page.getByRole('heading',{name:'Antes de sair',exact:true})).toHaveCount(0);
  await expect(page.getByRole('button',{name:'Compartilhar preparo da retirada',exact:true})).toHaveCount(0);
});

test('voz só inicia por comando e para ao sair da ficha',async({page})=>{
  await page.addInitScript(()=>Object.defineProperty(window,'speechSynthesis',{configurable:true,value:{
    getVoices:()=>[],
    speak:(fala:SpeechSynthesisUtterance)=>{document.documentElement.dataset.vozTexto=fala.text;document.documentElement.dataset.vozIdioma=fala.lang;},
    cancel:()=>{document.documentElement.dataset.vozParadas=String(Number(document.documentElement.dataset.vozParadas??0)+1);}
  }}));
  await page.goto('/medicamento/pfpb-losartana-potassica-50mg');
  expect(await page.locator('html').getAttribute('data-voz-texto')).toBeNull();
  await page.getByRole('button',{name:'Ouvir ficha',exact:true}).click();
  await expect(page.getByRole('button',{name:'Parar leitura',exact:true})).toBeVisible();
  await expect(page.locator('html')).toHaveAttribute('data-voz-idioma','pt-BR');
  await expect(page.locator('html')).toHaveAttribute('data-voz-texto',/Receita médica dentro da validade/);
  await page.getByRole('button',{name:'Parar leitura',exact:true}).click();
  await expect(page.getByRole('button',{name:'Ouvir ficha',exact:true})).toBeVisible();
  await page.getByRole('button',{name:'Ouvir ficha',exact:true}).click();
  await page.evaluate(()=>{
    Object.defineProperty(document,'visibilityState',{value:'hidden',configurable:true});
    document.dispatchEvent(new Event('visibilitychange'));
  });
  await expect(page.getByRole('button',{name:'Ouvir ficha',exact:true})).toBeVisible();
  await page.evaluate(()=>{
    Object.defineProperty(document,'visibilityState',{value:'visible',configurable:true});
    document.dispatchEvent(new Event('visibilitychange'));
  });
  await page.getByRole('button',{name:'Ouvir ficha',exact:true}).click();
  const antes=Number(await page.locator('html').getAttribute('data-voz-paradas'));
  await page.getByRole('tab',{name:'Perfil',exact:true}).click();
  await expect(page.getByRole('heading',{level:1,name:/Seu espaço na Mani/})).toBeVisible();
  await expect.poll(async()=>Number(await page.locator('html').getAttribute('data-voz-paradas'))).toBeGreaterThan(antes);
});

test('voz indisponível não impede ler a ficha',async({page})=>{
  await page.addInitScript(()=>Object.defineProperty(window,'speechSynthesis',{value:undefined,configurable:true}));
  await page.goto('/medicamento/pfpb-losartana-potassica-50mg');
  await expect(page.getByRole('button',{name:'Ouvir ficha',exact:true})).toBeDisabled();
  await expect(page.getByText('A voz do sistema não está disponível neste navegador.',{exact:false})).toBeVisible();
  await expect(page.getByRole('heading',{level:2,name:'O que levar',exact:true})).toBeVisible();
});

test('falha do mecanismo de voz oferece recuperação por texto',async({page})=>{
  await page.addInitScript(()=>Object.defineProperty(window,'speechSynthesis',{configurable:true,value:{getVoices:()=>[],cancel:()=>{},speak:(fala:SpeechSynthesisUtterance)=>{queueMicrotask(()=>fala.dispatchEvent(new Event('error')));}}}));
  await page.goto('/medicamento/pfpb-losartana-potassica-50mg');
  await page.getByRole('button',{name:'Ouvir ficha',exact:true}).click();
  await expect(page.getByText('Não conseguimos iniciar ou continuar a voz.',{exact:false})).toBeVisible();
  await expect(page.getByRole('button',{name:'Ouvir ficha',exact:true})).toBeEnabled();
  await expect(page.getByRole('heading',{level:2,name:'O que levar',exact:true})).toBeVisible();
});

test('pacote regional preserva versão íntegra após falha e permite remoção offline',async({page,context},info)=>{
  await page.goto('/farmacias?uf=MT&municipio=Rondon%C3%B3polis');
  await aguardarDados(page);
  await page.evaluate(async()=>{await navigator.serviceWorker.ready;});
  await page.reload();
  await aguardarDados(page);
  await gerenciarDados(page);
  await page.getByRole('heading',{name:'Este estado sem internet',exact:true}).scrollIntoViewIfNeeded();
  await page.screenshot({path:`artifacts/offline-${info.project.name}.png`,fullPage:true});
  // Novo script URL força uma instalação/ativação sem modificar arquivos do build.
  await page.evaluate(async()=>{
    const mudou=new Promise<void>(resolve=>navigator.serviceWorker.addEventListener('controllerchange',()=>resolve(),{once:true}));
    await navigator.serviceWorker.register('/sw.js?teste-pacote-regional=2');
    await mudou;
  });
  const salvoAntes=await page.evaluate(async()=>{
    const resposta=await (await caches.open('mani-rede-pacotes-v1')).match(new URL('/__mani_offline__/MT',location.origin).href);
    return resposta?.text();
  });
  expect(salvoAntes).toBeTruthy();
  await context.setOffline(true);
  if(!await page.getByRole('button',{name:'Conferir dados salvos',exact:true}).count())await gerenciarDados(page);
  await page.getByRole('button',{name:'Conferir dados salvos',exact:true}).click();
  await expect(page.getByText('Não foi possível concluir.',{exact:false})).toBeVisible();
  const salvoDepois=await page.evaluate(async()=>{
    const resposta=await (await caches.open('mani-rede-pacotes-v1')).match(new URL('/__mani_offline__/MT',location.origin).href);
    return resposta?.text();
  });
  expect(salvoDepois).toBe(salvoAntes);
  await page.goto('/farmacias?uf=MT');
  await aguardarDados(page);
  await expect(page.getByText(/farmácias participantes/).last()).toBeVisible();
  if(!await page.getByRole('button',{name:'Remover pacote offline deste estado',exact:true}).count())await gerenciarDados(page);
  await page.getByRole('button',{name:'Remover pacote offline deste estado',exact:true}).click();
  await expect(page.getByText('Pacote removido deste navegador.',{exact:false})).toBeVisible();
  await page.goto('/farmacias?uf=MT');
  await expect(page.getByText('Não conseguimos carregar este estado',{exact:true})).toBeVisible();
});

test.describe('integridade com resposta de rede controlada',()=>{
test.use({serviceWorkers:'block'});
test('consulta online continua quando conferência criptográfica não está disponível',async({page})=>{
  await page.addInitScript(()=>Object.defineProperty(crypto,'subtle',{value:undefined,configurable:true}));
  await page.goto('/farmacias?uf=MT');
  await expect(page.getByRole('button',{name:'Gerenciar uso sem internet',exact:true})).toHaveCount(0);
  await expect(page.getByText(/farmácias participantes/).last()).toBeVisible();
  await expect(page.getByRole('button',{name:'Baixar estado para usar offline',exact:true})).toHaveCount(0);
});
test('pacote regional rejeita resposta corrompida sem substituir cópia salva',async({page})=>{
  await page.goto('/farmacias?uf=MT');
  await aguardarDados(page);
  const original=readFileSync('data/rede/MT.mani','utf-8');
  const alterado=original.replace(/"cnpj":"[0-9]/,s=>s.slice(0,-1)+(s.endsWith('0')?'1':'0'));
  expect(alterado).not.toBe(original);
  expect(Buffer.byteLength(alterado)).toBe(Buffer.byteLength(original));
  await page.route('**/dados/rede/MT.json',route=>route.fulfill({status:200,contentType:'application/json',body:alterado}));
  await page.route('**/*.mani',route=>route.fulfill({status:200,contentType:'application/json',body:alterado}));
  if(!await page.getByRole('button',{name:'Conferir dados salvos',exact:true}).count())await gerenciarDados(page);
  await page.getByRole('button',{name:'Conferir dados salvos',exact:true}).click();
  await expect(page.getByText('Não foi possível concluir.',{exact:false})).toBeVisible();
  await aguardarDados(page);
  const preservado=await page.evaluate(async()=>{
    const resposta=await (await caches.open('mani-rede-pacotes-v1')).match(new URL('/__mani_offline__/MT',location.origin).href);
    return resposta?.text();
  });
  expect(preservado).toBe(original);
});
});

test('antes de sair separa documentos e não persiste a marcação',async({page},info)=>{
  await page.goto('/medicamento/pfpb-losartana-potassica-50mg');
  await expect(page.getByRole('heading',{level:2,name:'Antes de sair',exact:true})).toBeVisible();
  const receita=page.getByRole('checkbox',{name:/Receita médica dentro da validade/});
  await expect(receita).not.toBeChecked();
  await receita.click();
  await expect(receita).toBeChecked();
  await receita.click();
  await expect(receita).not.toBeChecked();
  await receita.click();
  await page.getByRole('button',{name:'Vou retirar para outra pessoa',exact:true}).click();
  await expect(page.getByText(/Para pessoa acamada ou impossibilitada/)).toBeVisible();
  await expect(page.getByRole('button',{name:'Ocultar regras para representantes',exact:true})).toHaveAttribute('aria-expanded','true');
  await page.screenshot({path:`artifacts/antes-de-sair-${info.project.name}.png`,fullPage:true});
  await page.reload();
  await expect(page.getByRole('checkbox',{name:/Receita médica dentro da validade/})).not.toBeChecked();
  await page.setViewportSize({width:320,height:740});
  const representar=page.getByRole('button',{name:'Vou retirar para outra pessoa',exact:true});
  await expect(page.locator('#mani-menu')).toHaveCount(0);
  await expect.poll(async()=>{const r=await representar.boundingBox();return r!.x+r!.width;}).toBeLessThanOrEqual(320);
  const caixa=await representar.boundingBox();
  expect(caixa!.x+caixa!.width).toBeLessThanOrEqual(320);
  const texto=await representar.getByText('Vou retirar para outra pessoa',{exact:true}).boundingBox();
  expect(texto!.x+texto!.width).toBeLessThanOrEqual(caixa!.x+caixa!.width);
  await page.goto('/medicamento/pfpb-absorvente-higienico');
  await expect(page.getByRole('checkbox',{name:/Autorização do Programa Dignidade Menstrual/})).toBeVisible();
  await expect(page.getByRole('checkbox',{name:/Receita médica dentro da validade/})).toHaveCount(0);
  await expect(page.getByRole('button',{name:'Vou retirar para outra pessoa',exact:true})).toHaveCount(0);
  await page.goto('/medicamento/pfpb-fralda-geriatrica');
  await expect(page.getByRole('checkbox',{name:/Prescrição, laudo ou atestado/})).toBeVisible();
  await expect(page.getByRole('checkbox',{name:/60 anos ou mais/})).toBeVisible();
  await expect(page.getByText(/consultadas em 02\/12\/2026/)).toBeVisible();
});

test('compartilhar ficha permite copiar quando integração não está disponível',async({page})=>{
  await page.addInitScript(()=>{
    Object.defineProperty(navigator,'share',{value:undefined,configurable:true});
    Object.defineProperty(navigator,'clipboard',{value:undefined,configurable:true});
  });
  const farmacia=JSON.parse(readFileSync('data/rede/MT.mani','utf-8')).farmacias[0];
  await page.goto(`/local/MT/${farmacia.id}`);
  await page.getByRole('button',{name:'Compartilhar ficha',exact:true}).click();
  const texto=page.getByRole('textbox',{name:'Texto público da ficha para copiar'});
  await expect(texto).toBeVisible();
  await expect(texto).toHaveValue(new RegExp(farmacia.nome.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')));
  await expect(texto).toHaveValue(/Fonte: https:/);
  await expect(texto).toHaveValue(/Cadastro não confirma atendimento/);
  await expect(texto).toHaveValue(/Em emergência, ligue 192/);
});

test('compartilhamento web prepara a ficha sem enviar automaticamente',async({page})=>{
  await page.addInitScript(()=>{
    Object.defineProperty(navigator,'share',{value:async(dados:ShareData)=>{
      document.documentElement.dataset.fichaCompartilhada=dados.text;
    },configurable:true});
  });
  const farmacia=JSON.parse(readFileSync('data/rede/MT.mani','utf-8')).farmacias[0];
  await page.goto(`/local/MT/${farmacia.id}`);
  await page.getByRole('button',{name:'Compartilhar ficha',exact:true}).click();
  const texto=await page.locator('html').getAttribute('data-ficha-compartilhada');
  expect(texto).toContain(farmacia.nome);
  expect(texto).toContain('Base consultada em');
  expect(texto).toContain('Confirme estoque');
  await expect(page.getByRole('textbox',{name:'Texto público da ficha para copiar'})).toHaveCount(0);
});

test('títulos estruturam a leitura e busca funciona somente por teclado', async ({page}) => {
  await page.goto('/buscar');
  await expect(page.getByRole('heading',{level:1,name:/Encontre seu medicamento/})).toBeVisible();
  const campo=page.getByRole('textbox',{name:'Nome ou princípio ativo'});
  // Tab parte do documento: não usar focus() para contornar a ordem real.
  let encontrou=false;
  for(let i=0;i<35;i++){
    await page.keyboard.press('Tab');
    if(await campo.evaluate(el=>el===document.activeElement)){encontrou=true;break;}
  }
  expect(encontrou).toBe(true);
  await page.keyboard.type('losartana');
  await expect(page.getByRole('heading',{level:2,name:'1 item encontrado',exact:true})).toBeVisible();
  await page.keyboard.press('Tab');
  await expect(page.getByRole('button',{name:/losartana potássica 50mg/})).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('heading',{level:1,name:'losartana potássica 50mg',exact:true})).toBeVisible();
  await expect(page.getByRole('heading',{level:2,name:'O que levar',exact:true})).toBeVisible();
});

test('início, cinco abas, busca com erro e documento de retirada', async ({ page }, info) => {
  const erros: string[] = [];
  page.on('pageerror', e => erros.push(e.message));
  await page.goto('/');
  await expect(page.getByText('O que você precisa?', { exact: false })).toBeVisible();
  await expect(page.getByRole('tab')).toHaveCount(5);
  await expect(page.getByRole('button', { name: '192', exact: true })).toBeInViewport();
  await page.screenshot({ path: `artifacts/mani-${info.project.name}-inicio.png`, fullPage: true });
  await page.getByRole('tab', { name: 'Buscar', exact: true }).click();
  await page.getByRole('textbox', { name: 'Nome ou princípio ativo' }).fill('metiformina');
  await expect(page.getByText('3 itens encontrados')).toBeVisible();
  await page.getByRole('button', { name: /cloridrato de metformina 850mg/ }).click();
  await expect(page.getByText('O que levar', { exact: true })).toBeVisible();
  await expect(page.getByRole('tab')).toHaveCount(5);
  await expect(page.getByRole('checkbox',{name:'Documento oficial com foto e CPF, ou documento de identidade que informe o CPF.',exact:true})).toBeVisible();
  await page.screenshot({ path: `artifacts/mani-${info.project.name}-medicamento.png`, fullPage: true });
  await page.getByRole('tab', { name: 'Locais', exact: true }).click();
  await expect(page.getByRole('textbox', { name: 'Município', exact: true })).toBeVisible();
  expect(erros).toEqual([]);
});

test('unidade salva persiste após recarregar e pode ser removida', async ({ page }) => {
  await page.goto('/soro');
  await page.getByRole('textbox', { name: 'Filtrar por município', exact: true }).fill('Rondonópolis');
  await page.getByRole('button', { name: /Santa Casa de Rondonópolis/ }).click();
  await page.getByRole('button', { name: 'Salvar unidade neste dispositivo', exact: true }).click();
  await page.goto('/salvos');
  await expect(page.getByRole('button', { name: /Santa Casa de Rondonópolis/ })).toBeVisible();
  await page.reload();
  await page.getByRole('button', { name: /Santa Casa de Rondonópolis/ }).click();
  await page.getByRole('button', { name: 'Remover dos salvos', exact: true }).click();
  await page.goto('/salvos');
  await expect(page.getByText('Seus salvos começam aqui')).toBeVisible();
});

test('soro não afirma estoque nem inventa atendimento para lagarta', async ({ page }) => {
  await page.goto('/soro');
  await expect(page.getByRole('button', { name: '192', exact: true })).toBeVisible();
  await page.getByRole('radio', { name: 'Lagarta', exact: true }).click();
  await expect(page.getByRole('radio',{name:'Lagarta',exact:true})).toBeChecked();
  await expect(page.getByRole('radio',{name:'Cobra',exact:true})).not.toBeChecked();
  await expect(page.getByText('Referências para lagarta ainda não verificadas')).toBeVisible();
  await page.getByRole('radio', { name: 'Cobra', exact: true }).click();
  await page.getByRole('textbox', { name: 'Filtrar por município' }).fill('cidade inexistente');
  await expect(page.getByText('Nenhuma referência nesta seleção')).toBeVisible();
});

test('base web abre offline após instalação do cache', async ({ page, context }) => {
  await page.goto('/');
  await page.evaluate(async () => { await navigator.serviceWorker.ready; });
  await page.reload();
  await expect(page.getByText('O que você precisa?', { exact: false })).toBeVisible();
  await context.setOffline(true);
  await page.goto('/buscar');
  await page.getByRole('textbox', { name: 'Nome ou princípio ativo' }).fill('losartana');
  await expect(page.getByText('1 item encontrado')).toBeVisible();
  await page.getByRole('button', { name: /losartana potássica 50mg/ }).click();
  await expect(page.getByText('O que levar', { exact: true })).toBeVisible();
  await page.goto('/LICENSE.txt');
  await expect(page.locator('body')).toContainText('GNU AFFERO GENERAL PUBLIC LICENSE');
  await page.goto('/NOTICE.txt');
  await expect(page.locator('body')).toContainText('Copyright (c) 2026 Ruan Alves');
  await page.goto('/THIRD_PARTY_NOTICES.txt');
  await expect(page.locator('body')).toContainText('Mani — avisos das dependências de produção');
  await expect(page.locator('body')).toContainText('Código próprio: AGPL-3.0-only © 2026 Ruan Alves');
  await expect(page.locator('body')).toContainText(/react@[^\r\n]+ — MIT/);
});

test('identidade clara e escura respeita movimento reduzido', async ({ page }, info) => {
  await page.emulateMedia({ colorScheme: 'dark', reducedMotion: 'reduce' });
  await page.goto('/sobre');
  await expect(page.getByRole('img', { name: 'Mani segurando uma folha de mandioca, com um cesto de raízes' })).toBeVisible();
  await expect(page.locator('video')).toHaveCount(0);
  await expect(page.getByRole('tab')).toHaveCount(5);
  await expect(page.getByRole('tab', { name: 'Perfil', exact: true })).toHaveAttribute('aria-selected', 'true');
  await page.screenshot({ path: `artifacts/mani-${info.project.name}-escuro-mascote.png`, fullPage: true });
});

test('localização automática mostra referências próximas sem digitar a cidade', async ({ page, context }, info) => {
  await context.grantPermissions(['geolocation']);
  await context.setGeolocation({ latitude: -15.5618, longitude: -56.1067, accuracy: 30 });
  await page.goto('/');
  await expect(page.getByRole('button', { name: /CIATOX/ })).toBeVisible();
  await page.getByRole('tab', { name: 'Locais', exact: true }).click();
  await expect(page.getByRole('combobox', {name:'Estado'})).toHaveAttribute('value','MT');
  await expect(page.getByRole('button',{name:'Filtrar Todos',exact:true})).toHaveAttribute('aria-pressed','true');
  await expect(page.getByRole('button',{name:'Filtrar UBS',exact:true})).toHaveAttribute('aria-pressed','false');
  await expect(page.getByRole('textbox', {name:'Município',exact:true})).toHaveValue('Cuiabá');
  const unidades = page.getByRole('button').filter({ hasText: /km em linha reta/ });
  await expect(unidades.first()).toBeVisible();
  await page.screenshot({ path: `artifacts/mani-${info.project.name}-locais-proximos.png`, fullPage: true });
  await expect.poll(() => page.evaluate(() => Object.keys(localStorage).filter(k => /localiza|latitude|longitude/.test(k)))).toEqual([]);
});

test('permissão negada não bloqueia busca e não repete pedido ao trocar abas', async ({ page }) => {
  await page.addInitScript(() => {
    (window as any).__pedidosLocalizacao = 0;
    Object.defineProperty(navigator, 'geolocation', { configurable: true, value: {
      getCurrentPosition: (_ok: unknown, erro: (e: { code: number }) => void) => { (window as any).__pedidosLocalizacao++; erro({ code: 1 }); },
    } });
  });
  await page.goto('/');
  await expect.poll(() => page.evaluate(() => (window as any).__pedidosLocalizacao)).toBe(1);
  await page.getByRole('tab', { name: 'Locais', exact: true }).click();
  await expect(page.getByRole('button',{name:'Usar minha localização',exact:true})).toBeVisible();
  await page.getByRole('textbox', { name: 'Município', exact: true }).fill('Rondonópolis');
  await expect(page.getByRole('button').filter({hasText:/Rondonópolis/}).first()).toBeVisible();
  await expect.poll(() => page.evaluate(() => (window as any).__pedidosLocalizacao)).toBe(1);
});

test('localização em São Paulo seleciona a base paulista, preservando piloto de soro', async ({ page, context }) => {
  await context.grantPermissions(['geolocation']);
  await context.setGeolocation({ latitude: -23.55, longitude: -46.63 });
  await page.goto('/locais');
  await expect(page.getByRole('combobox',{name:'Estado'})).toHaveAttribute('value','SP');
  await expect(page.getByText(/unidades cadastradas/).first()).toBeVisible();
  await page.goto('/soro');
  await expect(page.getByText('Ainda não temos referências até 50 km', { exact: true })).toBeVisible();
});

test('chat central deixa conteúdo livre e oferece acesso interno à rede',async({page},info)=>{
 await page.goto('/');
 const abas=page.getByRole('tab');
 await expect(abas).toHaveCount(5);
 for(const [i,nome] of ['Início','Locais','Mani','Buscar','Perfil'].entries())await expect(abas.nth(i)).toHaveAttribute('aria-label',nome);
 await page.getByRole('tab',{name:'Mani',exact:true}).click();
 await page.getByRole('textbox',{name:'Mensagem para a Mani'}).fill('Fui picado por escorpião em Cuiabá MT');
 await page.getByRole('button',{name:'Enviar mensagem'}).click();
 await expect(page.getByText('Procure atendimento médico imediatamente.',{exact:false})).toBeVisible();
 await page.screenshot({path:`artifacts/mani-${info.project.name}-chat-final.png`});
 await page.getByRole('button',{name:'Ver pronto atendimento',exact:true}).click();
 await expect(page.getByRole('textbox',{name:'Município',exact:true})).toHaveValue('Cuiabá');
 await expect(page.getByRole('combobox',{name:'Estado'})).toHaveAttribute('value','MT');
 await expect(page.getByRole('tab')).toHaveCount(5);
});

test('medicamento abre farmácias, endereço e mapa dentro da Mani',async({page,context},info)=>{
 await page.goto('/medicamento/pfpb-losartana-potassica-50mg');
 await page.getByRole('button',{name:'Encontrar farmácias na minha região',exact:true}).click();
 await escolher(page,'Estado','MT');
 await page.getByRole('textbox',{name:'Município',exact:true}).fill('Rondonópolis');
 await expect(page.getByText(/farmácias participantes/).last()).toBeVisible();
 if(info.project.name==='desktop'){
   await expect(page.locator('iframe')).toHaveCount(1);
   const linhas=page.getByRole('button').filter({hasText:/Rondon[oó]polis ·/i});
   await expect(linhas.first()).toHaveAttribute('aria-pressed','true');
   await linhas.nth(1).click();
   await expect(linhas.nth(1)).toHaveAttribute('aria-pressed','true');
   await expect(linhas.first()).toHaveAttribute('aria-pressed','false');
   await page.getByRole('button',{name:'Ver ficha completa',exact:true}).click();
 }else await page.getByRole('button').filter({hasText:/Rondon[oó]polis ·/i}).first().click();
 await expect(page.getByRole('button',{name:'Traçar rota',exact:true})).toBeVisible();
 await expect(page.locator('iframe:visible')).toHaveAttribute('src',/openstreetmap.org|google.com\/maps/);
 await expect(page.getByText(/Participante na lista consultada/)).toBeVisible();
 expect(context.pages()).toHaveLength(1);
 await page.screenshot({path:`artifacts/mani-${info.project.name}-farmacia-final.png`,fullPage:true});
});

test('campanhas selecionam o mês e emergência está no Perfil',async({page},info)=>{
 await page.goto('/campanhas');
 await expect(page.getByRole('combobox',{name:'Mês das campanhas'})).toHaveAttribute('value',String(new Date().getMonth()+1));
 await escolher(page,'Mês das campanhas','1');
 await expect(page.getByText('Janeiro Branco',{exact:true})).toBeVisible();
 await escolher(page,'Mês das campanhas','2');
 await expect(page.getByText('Fevereiro Roxo',{exact:true})).toBeVisible();
 await escolher(page,'Mês das campanhas','9');
 await expect(page.getByText('Setembro Amarelo',{exact:true})).toBeVisible();
 await page.screenshot({path:`artifacts/mani-${info.project.name}-campanhas-final.png`});
 await page.getByRole('tab',{name:'Perfil',exact:true}).click();
 await page.getByRole('button',{name:/Emergência e contatos/}).click();
 await expect(page.getByRole('button',{name:'Ligar 192',exact:true})).toBeVisible();
 await expect(page.getByRole('button',{name:'Ligar 190',exact:true})).toBeVisible();
 await expect(page.getByText('Não há envio de SMS integrado.',{exact:false})).toBeVisible();
});

test('dock e abertura mantêm ações legíveis em telas pequenas',async({page},info)=>{
 test.skip(info.project.name!=='celular','Verificação específica dos espaços móveis.');
 await page.setViewportSize({width:360,height:740});
 await page.goto('/');
 const dock=page.getByRole('tablist');
 const inicioDock=(await dock.boundingBox())!.y;
 for(const nome of ['Remédios','Farmácias']){
   const rotulo=page.getByText(nome,{exact:true});
   const caixa=(await rotulo.boundingBox())!;
   expect(caixa.y+caixa.height).toBeLessThanOrEqual(inicioDock);
 }
 await expect(page.getByRole('button',{name:'192',exact:true})).toBeInViewport();
 await page.setViewportSize({width:393,height:852});
 await page.getByRole('tab',{name:'Mani',exact:true}).click();
 await expect(page.getByRole('tab',{name:'Mani',exact:true})).toHaveAttribute('aria-selected','true');
 const campo=(await page.getByRole('textbox',{name:'Mensagem para a Mani'}).boundingBox())!;
 for(const nome of ['Preciso de um remédio','Quero me vacinar','Fui picado por escorpião','Contatos rápidos']){
   const caixa=(await page.getByRole('button',{name:nome,exact:true}).boundingBox())!;
   expect(caixa.y+caixa.height).toBeLessThan(campo.y);
 }
 await page.getByRole('textbox',{name:'Mensagem para a Mani'}).fill('Fui picado por escorpião em Cuiabá MT');
 await page.getByRole('button',{name:'Enviar mensagem'}).click();
 await expect(page.getByText('Procure atendimento médico imediatamente.',{exact:false})).toBeInViewport();
});

test('transparência acompanha as contagens da base publicada',async({page},info)=>{
 await page.goto('/perfil');
 await expect(page.getByText('Datas e cobertura de cada fonte',{exact:true})).toBeVisible();
 await page.getByRole('button',{name:/Fontes e atualização/}).click();
 await expect(page.getByText('O identificador do catálogo local,',{exact:false})).toContainText('não é uma data única');
 await expect(page.getByText(`${redeMetadata.totais.unidades.toLocaleString('pt-BR')} unidades`,{exact:false})).toBeVisible();
 await expect(page.getByText(`${redeMetadata.totais.farmacias_com_coordenadas.toLocaleString('pt-BR')} farmácias têm coordenadas`,{exact:false})).toBeVisible();
 await expect(page.getByText('Como esta base foi atualizada',{exact:true})).toBeVisible();
 await expect(page.getByText('Última verificação automatizada:',{exact:false})).toContainText('UTC');
 await expect(page.getByRole('button',{name:'Ver histórico de verificações',exact:true})).toHaveAttribute('aria-expanded','false');
 await page.getByRole('button',{name:'Ver histórico de verificações',exact:true}).click();
 await expect(page.getByRole('button',{name:'Ocultar verificações',exact:true})).toHaveAttribute('aria-expanded','true');
 await expect(page.getByText('Histórico de verificações aprovadas',{exact:true})).toBeVisible();
 await page.screenshot({path:`artifacts/transparencia-${info.project.name}.png`,fullPage:true});
});
