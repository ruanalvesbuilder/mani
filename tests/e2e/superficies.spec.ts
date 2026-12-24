import {expect,test} from '@playwright/test';

test('caminhos da raiz e ações são planos, sem vidro nem sombra',async({page})=>{
 await page.goto('/');
 for(const nome of ['Remédios','Farmácias','Unidades do SUS','Vacinação','Campanhas do mês','Preciso de soro','192']){
  const acao=page.getByRole('button',{name:nome,exact:true}).last();
  await expect(acao).toHaveCSS('backdrop-filter','none');
  await expect(acao).toHaveCSS('box-shadow','none');
  expect((await acao.boundingBox())!.height).toBeGreaterThanOrEqual(54);
 }
 await page.getByRole('button',{name:'Campanhas do mês',exact:true}).click();
 await expect(page.getByRole('heading',{name:/Cada mês/})).toBeVisible();
});

test('soro mostra primeiro o que fazer, com fonte e data, antes das unidades',async({page})=>{
 await page.goto('/soro');
 await expect(page.getByRole('button',{name:'192',exact:true})).toBeInViewport();
 const passo=page.getByText('Procure atendimento médico imediatamente.',{exact:true});
 await expect(passo).toBeInViewport();
 await expect(page.getByText(/Ministério da Saúde .* consultadas em \d{2}\/\d{2}\/\d{4}/)).toBeVisible();
 const unidades=page.getByRole('heading',{name:'Unidades de referência em Mato Grosso'});
 expect((await passo.boundingBox())!.y).toBeLessThan((await unidades.boundingBox())!.y);
});

test('menu recolhe, acompanha altura e alterna com navegação móvel sem perder tela',async({page},info)=>{
 await page.setViewportSize({width:1440,height:900});await page.goto('/');
 const menu=page.locator('#mani-menu');await expect(menu).toBeVisible();
 const aberto=await menu.boundingBox();
 expect(aberto!.y).toBe(0);expect(aberto!.height).toBe(900);
 await page.screenshot({path:`artifacts/menu-expandido-${info.project.name}.png`});
 await page.getByRole('button',{name:'Recolher menu lateral',exact:true}).click();
 await expect(page.getByRole('button',{name:'Expandir menu lateral',exact:true})).toHaveAttribute('aria-expanded','false');
 await expect.poll(async()=>(await menu.boundingBox())!.width).toBeLessThan(aberto!.width/2);
 await expect(menu.getByRole('button',{name:'Ligar SAMU 192',exact:true})).toContainText('192');
 await page.screenshot({path:`artifacts/menu-compacto-${info.project.name}.png`});
 await menu.getByRole('tab',{name:'Perfil',exact:true}).click();
 await expect(page.getByRole('heading',{name:/Seu espaço na Mani/})).toBeVisible();
 await page.setViewportSize({width:390,height:844});
 await expect(menu).toHaveCount(0);await expect(page.locator('#mani-dock')).toBeVisible();
 await expect(page.locator('#mani-dock').getByRole('tab')).toHaveCount(5);
 await expect(page.getByRole('tab',{name:'Perfil',exact:true})).toHaveAttribute('aria-selected','true');
 await page.setViewportSize({width:1280,height:720});
 await expect(menu).toBeVisible();await page.getByRole('button',{name:'Expandir menu lateral',exact:true}).click();
 await expect.poll(async()=>(await menu.boundingBox())!.width).toBe(aberto!.width);
 await expect(page.getByRole('heading',{name:/Seu espaço na Mani/})).toBeVisible();
});
test('ação continua plana com movimento reduzido e leitura reforçada',async({page})=>{
 await page.emulateMedia({reducedMotion:'reduce'});await page.goto('/perfil');
 const acao=page.getByRole('button',{name:'Comparar jeitos de conversar',exact:true});
 await expect(acao).toHaveCSS('backdrop-filter','none');
 await expect(acao).toHaveCSS('transition-duration','0s');
 await page.getByRole('switch',{name:'Mais contraste',exact:true}).click();
 await expect(acao).toHaveCSS('backdrop-filter','none');
 await expect(page.locator('#mani-leitura-reforcada')).toBeVisible();
});
