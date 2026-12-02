import {expect,test} from '@playwright/test';
test.beforeAll(async({browser},info)=>{console.log(`Motor verificado: ${info.project.name} ${browser.version()}`);});

test('busca por teclado abre ficha e checklist funciona com espaço',async({page},info)=>{
 await page.goto('/buscar');
 const campo=page.getByRole('textbox',{name:'Nome ou princípio ativo'});
 for(let i=0;i<45;i++){
   await page.keyboard.press('Tab');if(await campo.evaluate(el=>el===document.activeElement))break;
 }
 await expect(campo).toBeFocused();await page.keyboard.type('losartana');
 await expect(page.getByText('1 item encontrado',{exact:true})).toBeVisible();
 await page.keyboard.press('Tab');
 await expect(page.getByRole('button',{name:/losartana potássica 50mg/})).toBeFocused();
 await page.keyboard.press('Enter');
 const documento=page.getByRole('checkbox',{name:/Documento oficial com foto e CPF/});
 await expect(documento).toHaveCSS('outline-style','solid');
 await expect(documento).toHaveCSS('outline-width','2px');
 for(let i=0;i<45;i++){
   await page.keyboard.press('Tab');if(await documento.evaluate(el=>el===document.activeElement))break;
 }
 await expect(documento).toBeFocused();await expect(documento).toHaveCSS('outline-width','3px');
 await page.keyboard.press('Space');await expect(documento).toBeChecked();
 await page.keyboard.press('Space');await expect(documento).not.toBeChecked();
 await page.screenshot({path:`artifacts/compatibilidade-ficha-${info.project.name}.png`});
});

test('duas apresentações retomam a mesma conversa',async({page})=>{
 await page.goto('/comparar-chat');
 const campo=page.getByRole('textbox',{name:'Mensagem para a Mani'});
 await campo.fill('Cuiabá MT');await page.getByRole('button',{name:'Enviar mensagem',exact:true}).click();
 await expect(page.getByText('Encontrei Cuiabá, MT.',{exact:false})).toBeVisible();
 await page.getByRole('button',{name:'Recolher conversa',exact:true}).click();
 await expect(campo).toHaveCount(0);await page.getByRole('button',{name:'Retomar conversa',exact:true}).click();
 await page.getByRole('button',{name:'Caixa recolhível',exact:true}).click();
 await expect(page.getByText('Encontrei Cuiabá, MT.',{exact:false})).toBeVisible();
 await page.getByRole('tab',{name:'Mani',exact:true}).click();
 await expect(page.getByText('Encontrei Cuiabá, MT.',{exact:false})).toBeVisible();
});

test('pacote regional e interface reabrem sem rede',async({page,context},info)=>{
 test.setTimeout(60000);
 await page.goto('/farmacias?uf=MT');
 const suporte=await page.evaluate(()=>Boolean(navigator.serviceWorker&&window.caches&&crypto.subtle));
 test.skip(!suporte,'Este ambiente do motor não disponibiliza as APIs necessárias; não equivale a homologação offline.');
 await expect(page.getByText('Pacote salvo neste navegador.',{exact:false})).toBeVisible();
 await page.evaluate(async()=>{await navigator.serviceWorker.ready;});await page.reload();
 await context.setOffline(true);await page.reload();
 await expect(page.getByText('Pacote salvo neste navegador.',{exact:false})).toBeVisible();
 await page.getByRole('tab',{name:'Buscar',exact:true}).click();
 await page.getByRole('textbox',{name:'Nome ou princípio ativo'}).fill('losartana');
 await expect(page.getByText('1 item encontrado',{exact:true})).toBeVisible();
 await page.screenshot({path:`artifacts/compatibilidade-offline-${info.project.name}.png`});
 await context.setOffline(false);
});

test('bloqueio do registro de cache não impede a consulta online',async({page})=>{
 await page.addInitScript(()=>{
   if(navigator.serviceWorker){
     navigator.serviceWorker.register=()=>Promise.reject(new Error('Bloqueio controlado no teste'));
     navigator.serviceWorker.getRegistration=()=>Promise.resolve(undefined);
   }
 });
 await page.goto('/fontes');
 await expect(page.getByText('A verificação de versões não está disponível neste navegador.',{exact:false})).toBeVisible();
 await page.getByRole('tab',{name:'Buscar',exact:true}).click();
 await page.getByRole('textbox',{name:'Nome ou princípio ativo'}).fill('losartana');
 await expect(page.getByText('1 item encontrado',{exact:true})).toBeVisible();
});
