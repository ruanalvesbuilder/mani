import {test,expect} from '@playwright/test';

test('calendário troca fase sem dados pessoais e preserva resumo offline',async({page,context},info)=>{
 await page.goto('/vacinas');
 await expect(page.getByRole('heading',{name:'Calendário por fase da vida',exact:true})).toBeVisible();
 for(const nome of ['Adolescente e jovem','Adulto','Pessoa idosa','Gestante','Criança']){
  const botao=page.getByRole('button',{name:nome,exact:true});
  await botao.click();await expect(botao).toHaveAttribute('aria-expanded','true');
 }
 await page.getByRole('button',{name:'Gestante',exact:true}).click();
 await expect(page.getByText('A partir da 28ª semana',{exact:true})).toBeVisible();
 await expect(page.getByRole('textbox')).toHaveCount(0);
 await expect(page.getByText(/Não é a lista completa nem uma indicação individual/)).toBeVisible();
 await page.getByRole('heading',{name:'Calendário por fase da vida',exact:true}).scrollIntoViewIfNeeded();
 await page.screenshot({path:`docs/imagens/calendario-vacinal-${info.project.name}.png`});
 await page.evaluate(async()=>{await navigator.serviceWorker.ready;});
 await page.reload();
 await expect(page.getByRole('button',{name:'Criança',exact:true})).toBeVisible();
 await context.setOffline(true);await page.reload();
 await page.getByRole('button',{name:'Pessoa idosa',exact:true}).click();
 await expect(page.getByText('A cada 6 meses',{exact:true})).toBeVisible();
 await context.setOffline(false);
});

test('Dose Certa é acessível na busca sem confirmar retirada ou misturar com elenco',async({page},info)=>{
 await page.goto('/buscar');
 await page.getByRole('button',{name:'Conhecer o Dose Certa · implantação anunciada',exact:true}).click();
 await expect(page).toHaveURL(/dose-certa/);
 await expect(page.getByRole('heading',{name:'Implantação anunciada',exact:true})).toBeVisible();
 await expect(page.getByText(/não confirmou lista de participantes nem início do atendimento/)).toBeVisible();
 await expect(page.getByText(/não calcula doses, não orienta manipulação e não recebe receitas/)).toBeVisible();
 await page.screenshot({path:`docs/imagens/dose-certa-${info.project.name}.png`});
 await page.getByRole('button',{name:'Consultar uma UBS na região',exact:true}).click();
 await expect(page).toHaveURL(/rede/);
});

test('calendário admite referência anterior e mantém reflow a 320 px',async({page})=>{
 await page.clock.install({time:new Date('2027-01-10T12:00:00Z')});
 await page.setViewportSize({width:320,height:800});await page.goto('/vacinas');
 await expect(page.getByText(/Esta referência é de um ano anterior/)).toBeVisible();
 await page.getByRole('button',{name:'Adolescente e jovem',exact:true}).click();
 await expect(page.getByRole('heading',{name:/Adolescente e jovem ·/})).toBeVisible();
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth)).toBe(true);
});
