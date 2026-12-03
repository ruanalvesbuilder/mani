import {expect,test} from '@playwright/test';
test('IA só recebe mensagem após ação explícita e preserva orientação do guia',async({page})=>{
 let enviada:unknown;
 await page.route('**/api/mani/status',r=>r.fulfill({json:{disponivel:true}}));
 await page.route('**/api/mani/conversar',r=>{enviada=r.request().postDataJSON();return r.fulfill({json:{texto:'Consulte a rede de saúde da Mani para encontrar as fichas na sua cidade.'}});});
 await page.goto('/mani');await page.getByRole('textbox',{name:'Mensagem para a Mani'}).fill('Como encontro uma UBS?');await page.getByRole('button',{name:'Enviar mensagem',exact:true}).click();
 const botao=page.getByRole('button',{name:'Explicar com IA',exact:true});await expect(botao).toBeVisible();expect(enviada).toBeUndefined();await botao.click();
 await expect(page.getByText('Consulte a rede de saúde da Mani para encontrar as fichas na sua cidade.',{exact:true})).toBeVisible();
 expect(enviada).toEqual({mensagem:'Como encontro uma UBS?'});
 await expect(page.getByRole('button',{name:'Encontrar atendimento',exact:true})).toBeVisible();
});
test('urgência não consulta o modelo mesmo quando o servidor está disponível',async({page})=>{
 let consultas=0;await page.route('**/api/mani/**',r=>{consultas++;return r.fulfill({json:{disponivel:true}});});
 await page.goto('/mani');await page.getByRole('textbox',{name:'Mensagem para a Mani'}).fill('Fui picado por escorpião em Cuiabá MT');await page.getByRole('button',{name:'Enviar mensagem',exact:true}).click();
 await expect(page.getByText('Procure atendimento médico imediatamente.',{exact:false})).toBeVisible();
 await expect(page.getByRole('button',{name:'Ligar SAMU 192',exact:true}).last()).toBeVisible();await expect(page.getByRole('button',{name:'Explicar com IA',exact:true})).toHaveCount(0);expect(consultas).toBe(0);
});
