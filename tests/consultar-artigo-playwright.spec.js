const { test, expect } = require('@playwright/test');

test('SAUCE-1 — Consultar artigo sobre Playwright', async ({ page }) => {
  const tituloArtigo = 'Getting Started with Playwright Testing';
  // O hub pode exibir o mesmo artigo nos destaques e na lista geral.
  const linkArtigo = page.getByRole('link', { name: new RegExp(tituloArtigo) })
    .filter({ visible: true })
    .first();

  await page.goto('/');

  const recusarCookies = page.getByRole('button', { name: 'Deny Non-Essential', exact: true });
  if (await recusarCookies.isVisible()) {
    await recusarCookies.click();
  }

  await test.step('CA01 — Exibir a página de conteúdos sobre Playwright', async () => {
    await page.getByRole('button', { name: 'Resources', exact: true }).press('Enter');
    await page.getByRole('link', { name: 'Playwright', exact: true })
      .and(page.locator('a[href$="/resources/topic-hub/playwright"]'))
      .click();

    await expect(page).toHaveURL(/\/resources\/topic-hub\/playwright\/?$/);
    await expect(page.getByRole('heading', { name: 'Playwright', level: 1, exact: true })).toBeVisible();
  });

  await test.step('CA02 — Encontrar o artigo na página', async () => {
    await expect(linkArtigo).toBeVisible();
  });

  await test.step('CA03 — Abrir o artigo e conferir o título', async () => {
    await linkArtigo.click();

    await expect(page).toHaveURL(/\/resources\/blog\/getting-started-with-playwright-testing\/?$/);
    await expect(page.getByRole('heading', { name: tituloArtigo, level: 1, exact: true })).toBeVisible();
  });
});
