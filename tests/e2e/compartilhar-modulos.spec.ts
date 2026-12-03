import {expect,test} from '@playwright/test';
import {readFileSync} from 'node:fs';
const unidade=JSON.parse(readFileSync('data/unidades.json','utf8'))[0];

test('ficha do medicamento pode ser copiada offline sem compartilhar marcações',async({page,context},info)=>{
 await page.addInitScript(()=>{
   Object.defineProperty(navigator,'share',{value:undefined,configurable:true});
   Object.defineProperty(navigator,'clipboard',{value:undefined,configurable:true});
 });
 await page.goto('/medicamento/pfpb-losartana-potassica-50mg');
 await page.evaluate(async()=>{await navigator.serviceWorker.ready;});await page.reload();
 await context.setOffline(true);
 await page.getByRole('checkbox',{name:/Documento oficial com foto/}).check();
 await page.getByRole('button',{name:'Compartilhar ficha do item',exact:true}).click();
 const texto=page.getByRole('textbox',{name:'Texto público da ficha para copiar'});
 await expect(texto).toHaveValue(/Mani · losartana potássica 50mg/);
 await expect(texto).toHaveValue(/Elenco: https:/);await expect(texto).toHaveValue(/Regras: https:/);
 await expect(texto).toHaveValue(/estoque não informado/);
 await expect(texto).not.toHaveValue(/marcado|selecionado/);
 await page.screenshot({path:`artifacts/compartilhar-item-${info.project.name}.png`});
 await context.setOffline(false);
});

test('soro prepara mensagem somente por ação explícita e mantém emergência acessível',async({page},info)=>{
 await page.addInitScript(()=>{
   Object.defineProperty(navigator,'share',{value:async(dados:ShareData)=>{
     document.documentElement.dataset.textoCompartilhado=dados.text;
   },configurable:true});
 });
 await page.goto(`/unidade/${unidade.id}`);
 await expect(page.locator('html')).not.toHaveAttribute('data-texto-compartilhado');
 await page.getByRole('button',{name:'Compartilhar referência de soro',exact:true}).click();
 const texto=await page.locator('html').getAttribute('data-texto-compartilhado');
 expect(texto).toMatch(/^Em emergência, ligue 192\./);expect(texto).toContain(unidade.nome);
 expect(texto).toContain('Fonte: '+unidade.fonte);expect(texto).toContain('não confirma disponibilidade atual de soro');
 await expect(page.getByRole('button',{name:'192',exact:true})).toBeVisible();
 await expect(page.getByRole('textbox',{name:'Texto público da ficha para copiar'})).toHaveCount(0);
 await page.screenshot({path:`artifacts/compartilhar-soro-${info.project.name}.png`});
});

test('cancelar compartilhamento não exibe erro e falha posterior oferece texto',async({page})=>{
 await page.addInitScript(()=>{
   let chamadas=0;
   Object.defineProperty(navigator,'share',{value:async()=>{
     chamadas++;if(chamadas===1)throw new DOMException('Cancelado','AbortError');
     throw new Error('Falha controlada');
   },configurable:true});
 });
 await page.goto('/medicamento/pfpb-losartana-potassica-50mg');
 const compartilhar=page.getByRole('button',{name:'Compartilhar ficha do item',exact:true});
 await compartilhar.click();
 const texto=page.getByRole('textbox',{name:'Texto público da ficha para copiar'});
 await expect(texto).toHaveCount(0);
 await expect(page.getByText('Não foi possível compartilhar automaticamente. Você pode copiar o texto abaixo.',{exact:true})).toHaveCount(0);
 await compartilhar.click();await expect(texto).toBeVisible();await expect(texto).toHaveValue(/losartana/);
});
