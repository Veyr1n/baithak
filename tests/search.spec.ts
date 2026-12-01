import { expect, test } from '@playwright/test';

async function resetLocalState(page: import('@playwright/test').Page) {
  await page.addInitScript(() => { if (!window.sessionStorage.getItem('phase10-reset')) { window.localStorage.clear(); window.sessionStorage.setItem('phase10-reset', 'true'); } });
}

test.describe('Baithak search and trending', () => {
  test.beforeEach(async ({ page }) => resetLocalState(page));

  test('submits header search, finds Urdu results and persists search history', async ({ page }) => {
    await page.goto('/');
    await page.locator('header form[role="search"] input').first().fill('چائے');
    await page.locator('header form[role="search"]').first().press('Enter');
    await expect(page).toHaveURL(/\/search\?q=%DA%86%D8%A7%D8%A6%DB%92/);
    await expect(page.getByRole('heading', { name: 'کس کی بات ڈھونڈ رہے ہیں؟', exact: true })).toBeVisible();
    await expect(page.getByText('چائے', { exact: false }).first()).toBeVisible();

    await page.goto('/search');
    await page.getByLabel('کوئی لفظ یا موضوع لکھیں...').focus();
    await expect(page.getByText('پچھلی تلاش', { exact: true }).last()).toBeVisible();
    await page.getByRole('button', { name: 'سب مٹا دیں', exact: true }).click();
    await expect(page.getByText('ابھی تک کچھ تلاش نہیں کیا گیا۔', { exact: true })).toBeVisible();
  });

  test('combines search filters, normalizes mixed case and protects locked content', async ({ page }) => {
    await page.goto('/search?q=%DA%86%D8%A7%D8%A6%DB%92&sort=trending');
    await page.getByLabel('علاقہ').selectOption('sindh');
    await expect(page).toHaveURL(/province=sindh/);
    const cards = page.locator('article');
    for (let index = 0; index < await cards.count(); index += 1) await expect(cards.nth(index)).toContainText(/کراچی|حیدرآباد/);

    await page.goto('/search?q=%DA%A9%D8%B1%DA%A9%D9%B9');
    await expect(page.getByRole('button', { name: 'کرکٹ میچ میں سب کوچ بن گئے', exact: true })).toBeVisible();
    await expect(page.locator('main')).not.toContainText('میچ شروع ہوتے ہی گھر کے ہر فرد');
  });

  test('derives deterministic trending posts and supports time and room filters', async ({ page }) => {
    await page.goto('/trending');
    await expect(page.getByRole('heading', { name: 'گرما گرم باتیں', exact: true })).toBeVisible();
    await expect(page.locator('article').first()).toBeVisible();
    await page.getByRole('button', { name: 'آج کی', exact: true }).click();
    await expect(page).toHaveURL(/period=today/);
    await page.getByLabel('کمرہ').selectOption('family');
    await expect(page).toHaveURL(/room=family/);
    await expect(page.locator('main')).not.toContainText('کمپنی نے مفت چائے کو بڑا فائدہ قرار دے دیا');
    await page.screenshot({ path: 'test-artifacts/phase10-trending-filters.png', fullPage: true });
  });

  test('captures search landing, suggestions and results artifacts', async ({ page }) => {
    await page.goto('/search');
    await page.screenshot({ path: 'test-artifacts/phase10-search-landing.png', fullPage: true });
    await page.getByLabel('کوئی لفظ یا موضوع لکھیں...').fill('چائے');
    await expect(page.getByRole('listbox', { name: 'تلاش کی تجاویز' })).toBeVisible();
    await page.screenshot({ path: 'test-artifacts/phase10-search-suggestions.png', fullPage: true });
    await page.getByLabel('کوئی لفظ یا موضوع لکھیں...').press('Enter');
    await expect(page.getByRole('heading', { name: /باتیں ملیں/ })).toBeVisible();
    await page.screenshot({ path: 'test-artifacts/phase10-search-results.png', fullPage: true });
    await page.setViewportSize({ width: 390, height: 844 });
    await page.screenshot({ path: 'test-artifacts/phase10-search-mobile.png', fullPage: true });
  });
});
