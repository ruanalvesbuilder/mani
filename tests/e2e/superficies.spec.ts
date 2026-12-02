import {expect,test} from '@playwright/test';
test('acabamento de vidro cede à leitura reforçada e ao movimento reduzido',async({page})=>{
 await page.emulateMedia({reducedMotion:'reduce'});await page.goto('/perfil');
 const acao=page.getByRole('button',{name:'Comparar jeitos de conversar',exact:true});
 await expect(acao).toHaveCSS('backdrop-filter','blur(10px)');
 await expect(acao).toHaveCSS('transition-duration','0s');
 await page.getByRole('switch',{name:'Mais contraste',exact:true}).click();
 await expect(acao).toHaveCSS('backdrop-filter','none');
 await expect(page.locator('#mani-leitura-reforcada')).toBeVisible();
});
