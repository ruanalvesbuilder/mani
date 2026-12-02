import {expect,test} from '@playwright/test';

test('Perfil explica a Mani e mantém a página Sobre disponível offline',async({page,context},info)=>{
 await page.goto('/perfil');
 await page.getByRole('button',{name:/Sobre a Mani/}).click();
 await expect(page.getByRole('heading',{level:1,name:'O que é a Mani?',exact:true})).toBeVisible();
 await expect(page.getByRole('heading',{name:'E quando não tem internet?',exact:true})).toBeVisible();
 await expect(page.getByText('Não há atualização garantida em segundo plano',{exact:false})).toBeVisible();
 await expect(page.getByRole('button',{name:'Preparar meu estado offline',exact:true})).toBeEnabled();
 await page.evaluate(async()=>{await navigator.serviceWorker.ready;});
 await context.setOffline(true);await page.reload();
 await expect(page.getByRole('heading',{level:1,name:'O que é a Mani?',exact:true})).toBeVisible();
 await page.screenshot({path:`artifacts/sobre-${info.project.name}.png`});
 await context.setOffline(false);
});

test('guia mantém a região na continuação e limpa o contexto com a conversa',async({page})=>{
 await page.goto('/mani');
 const campo=page.getByRole('textbox',{name:'Mensagem para a Mani'});
 await campo.fill('Cuiabá MT');await page.getByRole('button',{name:'Enviar mensagem',exact:true}).click();
 await expect(page.getByText('Encontrei Cuiabá, MT.',{exact:false})).toBeVisible();
 await campo.fill('e vacina?');await page.getByRole('button',{name:'Enviar mensagem',exact:true}).click();
 await page.getByRole('button',{name:'Localizar unidades',exact:true}).click();
 await expect(page).toHaveURL(/uf=MT/);await expect(page).toHaveURL(/municipio=Cuiab/);
 await page.getByRole('tab',{name:'Mani',exact:true}).click();
 await page.getByRole('button',{name:'Limpar conversa',exact:true}).click();
 await campo.fill('e vacina?');await page.getByRole('button',{name:'Enviar mensagem',exact:true}).click();
 await page.getByRole('button',{name:'Localizar unidades',exact:true}).click();
 await expect(page).not.toHaveURL(/municipio=Cuiab/);
});
