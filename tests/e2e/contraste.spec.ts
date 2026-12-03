import { expect,test } from '@playwright/test';

for(const tema of ['light','dark'] as const)test(`contraste forçado ${tema} preserva seleção, foco e checklist`,async({page},info)=>{
  await page.emulateMedia({forcedColors:'active',colorScheme:tema});
  await page.goto('/perfil');
  await expect(page.getByRole('heading',{level:1,name:/Seu espaço na Mani/})).toBeVisible();
  expect(await page.evaluate(()=>matchMedia('(forced-colors: active)').matches)).toBe(true);
  const selecionada=page.getByRole('tab',{name:'Perfil',exact:true});
  await page.screenshot({path:`artifacts/contraste-${tema}-${info.project.name}.png`});
  await expect(selecionada).toHaveCSS('border-top-style','solid');
  await expect(selecionada).toHaveCSS('border-top-width','2px');
  const grande=page.getByRole('switch',{name:'Letra grande',exact:true});
  await expect(grande).toHaveCSS('opacity','1');
  await expect(grande).toHaveCSS('forced-color-adjust','auto');
  await expect(grande).toBeEnabled();await grande.click();await expect(grande).toBeChecked();
  await page.getByRole('tab',{name:'Buscar',exact:true}).click();
  const campo=page.getByRole('textbox',{name:'Nome ou princípio ativo'});
  let alcançou=false;
  for(let i=0;i<60;i++){
    await page.keyboard.press('Tab');
    if(await campo.evaluate(el=>el===document.activeElement)){alcançou=true;break;}
  }
  expect(alcançou).toBe(true);
  await expect(campo.locator('..')).toHaveCSS('outline-style','solid');
  await expect(campo.locator('..')).toHaveCSS('outline-width','3px');
  await page.keyboard.type('losartana');await page.keyboard.press('Tab');
  const resultado=page.getByRole('button',{name:/losartana potássica 50mg/});
  await expect(resultado).toBeFocused();
  await expect(resultado).toHaveCSS('filter','none');
  await page.keyboard.press('Enter');
  const documento=page.getByRole('checkbox',{name:/Documento oficial com foto e CPF/});
  for(let i=0;i<60;i++){
    await page.keyboard.press('Tab');
    if(await documento.evaluate(el=>el===document.activeElement))break;
  }
  await expect(documento).toBeFocused();
  await expect(documento).toHaveCSS('outline-width','3px');
  await page.keyboard.press('Space');
  await expect(documento).toBeChecked();
  await page.screenshot({path:`artifacts/contraste-checklist-${tema}-${info.project.name}.png`});
});
