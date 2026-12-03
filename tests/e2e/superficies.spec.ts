import {expect,test} from '@playwright/test';

test('linhas de navegação não recebem moldura de campo e cards preservam vidro',async({page})=>{
 await page.goto('/');
 const campanha=page.getByRole('button',{name:/Campanhas do mês Janeiro Branco/});
 await expect(campanha).toHaveCSS('backdrop-filter','none');
 await expect(campanha).toHaveCSS('box-shadow','none');
 await expect(campanha).toHaveCSS('border-top-width','0px');
 const soro=page.getByRole('button',{name:'Preciso de soro',exact:true});
 await expect(soro).toHaveCSS('border-top-width','0px');
 await expect(soro).toHaveCSS('align-self',/^(flex|flow)-start$/);
 await expect(page.getByRole('button',{name:'Remédios',exact:true})).toHaveCSS('backdrop-filter','blur(10px)');
 await campanha.click();
 await expect(page.getByRole('heading',{name:/Cada mês/})).toBeVisible();
});

test('menu recolhe, acompanha altura e alterna com navegação móvel sem perder tela',async({page},info)=>{
 await page.setViewportSize({width:1440,height:900});await page.goto('/');
 const menu=page.locator('#mani-menu');await expect(menu).toBeVisible();
 const aberto=await menu.boundingBox();
 expect(aberto!.y).toBe(12);expect(aberto!.height).toBe(876);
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
test('acabamento de vidro cede à leitura reforçada e ao movimento reduzido',async({page})=>{
 await page.emulateMedia({reducedMotion:'reduce'});await page.goto('/perfil');
 const acao=page.getByRole('button',{name:'Comparar jeitos de conversar',exact:true});
 await expect(acao).toHaveCSS('backdrop-filter','blur(10px)');
 await expect(acao).toHaveCSS('transition-duration','0s');
 await page.getByRole('switch',{name:'Mais contraste',exact:true}).click();
 await expect(acao).toHaveCSS('backdrop-filter','none');
 await expect(page.locator('#mani-leitura-reforcada')).toBeVisible();
});
