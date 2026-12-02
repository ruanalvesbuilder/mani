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

test('localização automática mostra referências próximas sem digitar a cidade', async ({ page, context }, info) => {
  await context.grantPermissions(['geolocation']);
  await context.setGeolocation({ latitude: -15.5618, longitude: -56.1067, accuracy: 30 });
  await page.goto('/');
  await expect(page.getByRole('button', { name: /CIATOX/ })).toBeVisible();
  await page.getByRole('tab', { name: 'Locais', exact: true }).click();
  await expect(page.getByText('Localização ativada', { exact: true })).toBeVisible();
  await expect(page.getByText('2 unidades até 50 km', { exact: true })).toBeVisible();
  const unidades = page.getByRole('button').filter({ hasText: /km em linha reta/ });
  await expect(unidades.first()).toContainText('CIATOX');
  await expect(unidades.first()).toContainText('0 km em linha reta');
  await page.screenshot({ path: `artifacts/mani-${info.project.name}-locais-proximos.png`, fullPage: true });
  await page.getByRole('button', { name: 'Ver toda a base', exact: true }).click();
  await expect(page.getByText('8 unidades na base', { exact: true })).toBeVisible();
  await expect.poll(() => page.evaluate(() => Object.keys(localStorage).filter(k => /localiza|latitude|longitude/.test(k)))).toEqual([]);
});

test('permissão negada não bloqueia busca e não repete pedido ao trocar abas', async ({ page }) => {
  await page.addInitScript(() => {
    (window as any).__pedidosLocalizacao = 0;
    Object.defineProperty(navigator, 'geolocation', { configurable: true, value: {
      getCurrentPosition: (_ok: unknown, erro: (e: { code: number }) => void) => { (window as any).__pedidosLocalizacao++; erro({ code: 1 }); },
    } });
  });
  await page.goto('/');
  await expect.poll(() => page.evaluate(() => (window as any).__pedidosLocalizacao)).toBe(1);
  await page.getByRole('tab', { name: 'Locais', exact: true }).click();
  await expect(page.getByText('Você pode continuar sem localização')).toBeVisible();
  await page.getByRole('textbox', { name: 'Município', exact: true }).fill('Rondonópolis');
  await expect(page.getByText('2 unidades na base', { exact: true })).toBeVisible();
  await expect.poll(() => page.evaluate(() => (window as any).__pedidosLocalizacao)).toBe(1);
});

test('fora da cobertura não apresenta referências distantes como próximas', async ({ page, context }) => {
  await context.grantPermissions(['geolocation']);
  await context.setGeolocation({ latitude: -23.55, longitude: -46.63 });
  await page.goto('/locais');
  await expect(page.getByText('Ainda não temos referências até 50 km', { exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'Ver toda a base', exact: true }).click();
  await expect(page.getByText('8 unidades na base', { exact: true })).toBeVisible();
});
