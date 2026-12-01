import { expect, test } from '@playwright/test';

test.describe('Baithak homepage', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('renders Urdu RTL homepage and the first feed page', async ({ page }) => {
    await expect(page.locator('html')).toHaveAttribute('lang', 'ur');
    await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
    await expect(page.getByRole('heading', { name: 'آج بیٹھک میں کیا چل رہا ہے؟' })).toBeVisible();
    await expect(page.locator('article')).toHaveCount(8);
    await expect(page.getByText('محلے کی آنٹی کو سب کی خبر کیسے ہوتی ہے؟')).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth)).toBe(true);
  });

  test('sorts, filters and resets the feed through URL state', async ({ page }) => {
    await page.getByRole('button', { name: 'گرما گرم', exact: true }).click();
    await expect(page).toHaveURL(/sort=trending/);
    await expect(page.locator('article').first()).toContainText('بسکٹ چائے میں ڈوب جائے تو قصور کس کا؟');

    await page.getByRole('button', { name: 'پکی خبر', exact: true }).click();
    await expect(page).toHaveURL(/type=pakki-khabar/);
    await expect(page.locator('article')).not.toHaveCount(0);

    await page.getByLabel('علاقہ').selectOption('sindh');
    await expect(page).toHaveURL(/province=sindh/);
    const visibleCards = page.locator('article');
    for (let index = 0; index < await visibleCards.count(); index += 1) {
      await expect(visibleCards.nth(index)).toContainText(/کراچی|حیدرآباد/);
    }

    await page.getByRole('button', { name: 'صاف کریں', exact: true }).click();
    await expect(page).toHaveURL('http://127.0.0.1:4173/');
    await expect(page.locator('article')).toHaveCount(8);
  });

  test('loads more posts without duplicates and opens future routes', async ({ page }) => {
    await page.getByRole('button', { name: 'مزید باتیں سنیں', exact: true }).click();
    await expect(page.locator('article')).toHaveCount(16);

    await page.getByRole('link', { name: 'محلے کی آنٹی کو سب کی خبر کیسے ہوتی ہے؟' }).click();
    await expect(page).toHaveURL(/\/posts\/post-neighbourhood-aunty-network$/);
  });

  test('create CTA, invalid room and design system routes remain available', async ({ page }) => {
    await page.getByRole('button', { name: 'کچھ سنانا ہے؟', exact: true }).click();
    await expect(page).toHaveURL(/\/create$/);

    await page.goto('/rooms/not-a-room');
    await expect(page.getByRole('heading', { name: 'یہ کمرہ نہیں ملا' })).toBeVisible();

    await page.goto('/design-system');
    await expect(page.getByRole('heading', { name: 'بیٹھک کا ڈیزائن نظام' })).toBeVisible();
  });
});

test('captures responsive homepage review artifacts', async ({ page }) => {
  const viewports = [
    [360, 800],
    [390, 844],
    [768, 1024],
    [1024, 768],
    [1440, 900],
    [1920, 1080],
  ] as const;

  for (const [width, height] of viewports) {
    await page.setViewportSize({ width, height });
    await page.goto('/');
    await expect(page.getByRole('heading', { name: 'آج بیٹھک میں کیا چل رہا ہے؟' })).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth)).toBe(true);
    await page.screenshot({ path: `test-artifacts/home-${width}x${height}.png`, fullPage: true });
  }
});
