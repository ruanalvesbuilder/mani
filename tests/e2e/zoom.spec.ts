import { chromium,expect,test,type Locator,type Page } from '@playwright/test';
import { resolve } from 'node:path';

// API da extensão de teste. Não há extensão, permissão ou acesso a abas no produto.
declare const chrome:{tabs:{query(query:{url:string}):Promise<{id:number}[]>;setZoom(id:number,fator:number):Promise<void>;getZoom(id:number):Promise<number>}};

async function alcançar(page:Page,alvo:Locator){
  for(let i=0;i<50;i++){
    await page.keyboard.press('Tab');
    if(await alvo.evaluate(el=>el===document.activeElement))return;
  }
  throw new Error('Controle não alcançado por Tab em 50 passos.');
}

for(const fator of [2,4])test(`zoom real ${fator*100}% mantém busca e checklist por teclado`,async({},info)=>{
  test.skip(info.project.name!=='desktop','Zoom de página do navegador desktop; não equivale a tamanho do sistema móvel.');
  const extensao=resolve('tests/e2e/support/zoom-extension');
  const contexto=await chromium.launchPersistentContext('',{
    channel:'chromium',headless:true,viewport:{width:1280,height:960},
    args:[`--disable-extensions-except=${extensao}`,`--load-extension=${extensao}`],
  });
  try{
    const baseURL=String(info.project.use.baseURL);
    const worker=contexto.serviceWorkers()[0]??await contexto.waitForEvent('serviceworker');
    const page=await contexto.newPage();
    await page.goto(new URL('/buscar',baseURL).href);
    await expect(page.getByRole('heading',{level:1,name:/Encontre seu medicamento/})).toBeVisible();
    const zoom=await worker.evaluate(async ({fator,url})=>{
      const abas=await chrome.tabs.query({url});
      if(abas.length!==1)throw new Error('Esperada uma única aba da Mani no perfil de teste.');
      await chrome.tabs.setZoom(abas[0].id,fator);
      return chrome.tabs.getZoom(abas[0].id);
    },{fator,url:new URL(baseURL).origin+'/*'});
    expect(zoom).toBeCloseTo(fator);
    await expect.poll(()=>page.evaluate(()=>innerWidth)).toBe(1280/fator);
    const campo=page.getByRole('textbox',{name:'Nome ou princípio ativo'});
    await alcançar(page,campo);
    await page.keyboard.type('losartana');
    await expect(page.getByRole('heading',{name:'1 item encontrado',exact:true})).toBeVisible();
    await page.keyboard.press('Tab');
    await expect(page.getByRole('button',{name:/losartana potássica 50mg/})).toBeFocused();
    await page.keyboard.press('Enter');
    const item=page.getByRole('checkbox',{name:/Documento oficial com foto e CPF/});
    await alcançar(page,item);
    await page.keyboard.press('Space');
    await expect(item).toBeChecked();
    await page.keyboard.press('Space');
    await expect(item).not.toBeChecked();
    await page.getByText('Documento oficial com foto e CPF, ou documento de identidade que informe o CPF.',{exact:true}).click();
    await expect(item).toBeChecked();
    expect(await item.evaluate(el=>el.closest('label')!.getBoundingClientRect().height)).toBeGreaterThanOrEqual(48);
    const limites=await item.boundingBox();
    expect(limites!.y).toBeGreaterThanOrEqual(0);
    expect(limites!.y+limites!.height).toBeLessThanOrEqual(960/fator);
    const dock=await page.getByRole('tablist').boundingBox();
    expect(limites!.y+limites!.height).toBeLessThanOrEqual(dock!.y);
    expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
    await page.screenshot({path:`artifacts/zoom-real-${fator*100}.png`});
  }finally{await contexto.close();}
});
