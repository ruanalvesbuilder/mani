import {expect,test} from '@playwright/test';
import {aguardarDados,gerenciarDados} from './support/dados-aparelho';

test('estado abre janela própria, filtra e devolve foco ao cancelar',async({page},info)=>{
 await page.goto('/rede?uf=MT');
 if(info.project.name==='desktop'){
   await page.setViewportSize({width:1920,height:1000});
   await expect.poll(async()=>(await page.getByRole('textbox',{name:'Nome da unidade ou bairro',exact:true}).boundingBox())!.width).toBeGreaterThan(1200);
 }
 const campo=page.getByRole('combobox',{name:'Estado',exact:true});
 await campo.click();const dialog=page.getByRole('dialog',{name:'Escolher estado'});
 await expect(dialog).toBeVisible();await expect(dialog.getByRole('textbox',{name:'Filtrar estado'})).toBeFocused();
 await dialog.getByRole('textbox').fill('São Paulo');
 await dialog.getByRole('button',{name:'SP · São Paulo',exact:true}).click();
 await expect(dialog).not.toBeVisible();await expect(campo).toHaveAttribute('value','SP');await expect(campo).toBeFocused();
 await campo.click();await page.keyboard.press('Escape');await expect(dialog).not.toBeVisible();await expect(campo).toBeFocused();
 await campo.click();await dialog.getByRole('textbox').fill('Mato Grosso');
 await page.screenshot({path:`artifacts/estado-modal-${info.project.name}.png`});
 await dialog.getByRole('button',{name:'Fechar seleção',exact:true}).click();
});

test('offline mostra estado simples e confirmação persiste ao conferir mesma versão',async({page})=>{
 await page.goto('/farmacias?uf=MT');await aguardarDados(page);
 await expect(page.getByText('Dados salvos neste navegador.',{exact:false})).toHaveCount(0);
 await expect(page.getByRole('button',{name:'Conferir dados salvos',exact:true})).toHaveCount(0);
 await expect(page.getByText(/^Publicado: MT/)).toHaveCount(0);
 await gerenciarDados(page);
 await page.getByRole('button',{name:'Conferir dados salvos',exact:true}).click();
 await expect(page.getByText('Você já está com os dados disponíveis mais recentes. Conferência concluída.',{exact:true})).toBeVisible();
 await page.getByRole('button',{name:'Gerenciar uso sem internet',exact:true}).click();
 await expect(page.getByText('Você já está com os dados disponíveis mais recentes. Conferência concluída.',{exact:true})).toBeVisible();
});
