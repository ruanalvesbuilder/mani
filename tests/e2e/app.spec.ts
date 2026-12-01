import { expect, test } from '@playwright/test';

test('início, cinco abas, busca com erro e documento de retirada', async ({ page }, info) => {
  const erros: string[] = [];
  page.on('pageerror', e => erros.push(e.message));
  await page.goto('/');
  await expect(page.getByText('O que você precisa?', { exact: false })).toBeVisible();
  await expect(page.getByRole('tab')).toHaveCount(5);
  await expect(page.getByRole('button', { name: '192', exact: true })).toBeInViewport();
  await page.screenshot({ path: `artifacts/mani-${info.project.name}-inicio.png`, fullPage: true });
  await page.getByRole('tab', { name: 'Buscar', exact: true }).click();
  await page.getByRole('textbox', { name: 'Nome ou princípio ativo' }).fill('metiformina');
  await expect(page.getByText('3 itens encontrados')).toBeVisible();
  await page.getByRole('button', { name: /cloridrato de metformina 850mg/ }).click();
  await expect(page.getByText('O que levar', { exact: true })).toBeVisible();
  await expect(page.getByRole('tab')).toHaveCount(5);
  await expect(page.getByText('Documento oficial com foto e CPF.', { exact: true })).toBeVisible();
  await page.screenshot({ path: `artifacts/mani-${info.project.name}-medicamento.png`, fullPage: true });
  await page.getByRole('tab', { name: 'Locais', exact: true }).click();
  await expect(page.getByRole('textbox', { name: 'Município', exact: true })).toBeVisible();
  expect(erros).toEqual([]);
});

test('unidade salva persiste após recarregar e pode ser removida', async ({ page }) => {
  await page.goto('/locais');
  await page.getByRole('textbox', { name: 'Município', exact: true }).fill('Rondonópolis');
  await page.getByRole('button', { name: /Santa Casa de Rondonópolis/ }).click();
  await page.getByRole('button', { name: 'Salvar unidade neste dispositivo', exact: true }).click();
  await page.goto('/salvos');
  await expect(page.getByRole('button', { name: /Santa Casa de Rondonópolis/ })).toBeVisible();
  await page.reload();
  await page.getByRole('button', { name: /Santa Casa de Rondonópolis/ }).click();
  await page.getByRole('button', { name: 'Remover dos salvos', exact: true }).click();
  await page.goto('/salvos');
  await expect(page.getByText('Seus salvos começam aqui')).toBeVisible();
});

test('soro não afirma estoque nem inventa atendimento para lagarta', async ({ page }) => {
  await page.goto('/soro');
  await expect(page.getByRole('button', { name: '192', exact: true })).toBeVisible();
  await page.getByRole('radio', { name: 'Lagarta', exact: true }).click();
  await expect(page.getByText('Referências para lagarta ainda não verificadas')).toBeVisible();
  await page.getByRole('radio', { name: 'Cobra', exact: true }).click();
  await page.getByRole('textbox', { name: 'Filtrar por município' }).fill('cidade inexistente');
  await expect(page.getByText('Nenhuma referência nesta seleção')).toBeVisible();
});

test('base web abre offline após instalação do cache', async ({ page, context }) => {
  await page.goto('/');
  await page.evaluate(async () => { await navigator.serviceWorker.ready; });
  await page.reload();
  await expect(page.getByText('O que você precisa?', { exact: false })).toBeVisible();
  await context.setOffline(true);
  await page.goto('/buscar');
  await page.getByRole('textbox', { name: 'Nome ou princípio ativo' }).fill('losartana');
  await expect(page.getByText('1 item encontrado')).toBeVisible();
  await page.getByRole('button', { name: /losartana potássica 50mg/ }).click();
  await expect(page.getByText('O que levar', { exact: true })).toBeVisible();
});

test('identidade clara e escura respeita movimento reduzido', async ({ page }, info) => {
  await page.emulateMedia({ colorScheme: 'dark', reducedMotion: 'reduce' });
  await page.goto('/sobre');
  await expect(page.getByRole('img', { name: 'Mani segurando uma folha de mandioca, com um cesto de raízes' })).toBeVisible();
  await expect(page.locator('video')).toHaveCount(0);
  await expect(page.getByRole('tab')).toHaveCount(5);
  await expect(page.getByRole('tab', { name: 'Perfil', exact: true })).toHaveAttribute('aria-selected', 'true');
  await page.screenshot({ path: `artifacts/mani-${info.project.name}-escuro-mascote.png`, fullPage: true });
});
