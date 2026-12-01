import { expect, test } from '@playwright/test';

async function reset(page: import('@playwright/test').Page) {
  await page.addInitScript((key) => {
    if (!window.sessionStorage.getItem(key)) {
      window.localStorage.clear();
      window.sessionStorage.setItem(key, 'true');
    }
  }, `phase16-${Date.now()}-${Math.random()}`);
}

test.describe('Baithak Phase 16 settings and supporting pages', () => {
  test.beforeEach(async ({ page }) => reset(page));

  test('renders complete supporting pages and the custom 404 experience', async ({ page }) => {
    for (const [path, heading] of [['/about', 'ہماری بیٹھک'], ['/guidelines', 'بیٹھک کے آداب'], ['/contact', 'ہم سے رابطہ کریں'], ['/privacy', 'رازداری کی پالیسی'], ['/terms', 'قواعد و ضوابط']] as const) {
      await page.goto(path);
      await expect(page.getByRole('heading', { name: heading, exact: true })).toBeVisible();
    }
    await page.goto('/a-gali-that-does-not-exist');
    await expect(page.getByRole('heading', { name: 'یہ کون سی گلی ہے؟', exact: true })).toBeVisible();
    await expect(page.getByRole('link', { name: 'صحن میں واپس جائیں' })).toHaveAttribute('href', '/');
  });

  test('persists notification and reading preferences centrally', async ({ page }) => {
    await page.goto('/settings');
    await expect(page.getByRole('heading', { name: 'ترتیبات', exact: true })).toBeVisible();
    await page.getByRole('switch', { name: 'پیالیوں کی اطلاعات' }).click();
    await page.getByRole('button', { name: 'بڑا متن', exact: true }).click();
    await page.getByRole('button', { name: 'آرام دہ فاصلہ', exact: true }).click();
    await page.getByRole('switch', { name: 'حرکت کم کریں' }).click();
    await page.reload();
    await expect(page.getByRole('switch', { name: 'پیالیوں کی اطلاعات' })).not.toBeChecked();
    await expect(page.getByRole('button', { name: 'بڑا متن', exact: true })).toHaveAttribute('aria-pressed', 'true');
    await expect(page.locator('html')).toHaveAttribute('data-text-size', 'large');
    await expect(page.locator('html')).toHaveAttribute('data-reading-spacing', 'comfortable');
    await expect(page.locator('html')).toHaveAttribute('data-reduced-motion', 'true');
  });

  test('restores a hidden post through settings without losing its interaction state', async ({ page }) => {
    await page.goto('/');
    const card = page.locator('article').filter({ hasText: 'خالہ نے پھر میری تنخواہ پوچھ لی!' }).first();
    await card.getByRole('button', { name: 'مزید اختیارات' }).click();
    await page.getByRole('menuitem', { name: 'یہ بات نہ دکھائیں' }).click();
    await page.goto('/settings');
    await expect(page.getByRole('heading', { name: 'چھپائی گئی باتیں', exact: true })).toBeVisible();
    await page.getByRole('button', { name: 'واپس دکھائیں', exact: true }).click();
    await expect(page.getByText('ابھی کوئی بات چھپی ہوئی نہیں۔', { exact: true })).toBeVisible();
    await page.goto('/');
    await expect(page.locator('article').filter({ hasText: 'خالہ نے پھر میری تنخواہ پوچھ لی!' }).first()).toBeVisible();
  });

  test('exports local data and resets only Baithak state after confirmation', async ({ page }) => {
    await page.goto('/settings');
    const downloadPromise = page.waitForEvent('download');
    await page.getByRole('button', { name: 'میری معلومات محفوظ کریں', exact: true }).click();
    const download = await downloadPromise;
    expect(download.suggestedFilename()).toMatch(/^baithak-.*-data\.json$/);
    await page.getByRole('button', { name: 'بیٹھک دوبارہ شروع کریں', exact: true }).click();
    await expect(page.getByRole('dialog')).toBeVisible();
    await page.getByRole('dialog').getByRole('button', { name: 'جی، سب مٹا دیں', exact: true }).click();
    await expect(page).toHaveURL(/\/$/);
    await page.goto('/wallet');
    await expect(page.getByRole('region', { name: 'چائے کا بیلنس' }).getByText('12 پیالیاں', { exact: true })).toBeVisible();
  });
});

test.describe('Baithak Phase 17 motion and Phase 18 readiness', () => {
  test.beforeEach(async ({ page }) => reset(page));

  test('keeps production metadata, branded assets and route-safe Vercel fallback available', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveTitle('بیٹھک — چائے ٹھنڈی، باتیں گرم');
    await expect(page.locator('link[rel="icon"]')).toHaveAttribute('href', '/favicon.svg');
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', '/social-preview.svg');
    await expect(page.locator('.route-content-transition')).toBeVisible();
    await page.goto('/settings');
    await expect(page.locator('.route-content-transition')).toBeVisible();
    await page.screenshot({ path: 'test-artifacts/phase16-settings.png', fullPage: true });
    await page.goto('/about');
    await page.screenshot({ path: 'test-artifacts/phase16-about.png', fullPage: true });
  });
});
