import {expect,type Page} from '@playwright/test';
export async function aguardarDados(page:Page){
 await expect.poll(()=>page.evaluate(async()=>!!await(await caches.open('mani-rede-pacotes-v1')).match(new URL('/__mani_offline__/MT',location.origin).href))).toBe(true);
}
export async function gerenciarDados(page:Page){
 await page.goto('/fontes');await page.getByRole('button',{name:'Gerenciar dados neste aparelho',exact:true}).click();
 await page.getByRole('button',{name:'Gerenciar uso sem internet',exact:true}).click();
}
