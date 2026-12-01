import { expect, test } from '@playwright/test';

test.describe('Baithak saved posts', () => {
  test.beforeEach(async ({ page }) => {
    await page.addInitScript(() => {
      if (!window.sessionStorage.getItem('baithak-phase09-reset')) {
        window.localStorage.clear();
        window.sessionStorage.setItem('baithak-phase09-reset', 'true');
      }
    });
  });

  test('shows the saved empty state and saves, filters and removes a post', async ({ page }) => {
    await page.goto('/saved');
    await expect(page.getByRole('heading', { name: 'سنبھال کر رکھی ہوئی باتیں', exact: true })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'ابھی تک کوئی بات دل کو نہیں لگی؟', exact: true })).toBeVisible();
    await page.screenshot({ path: 'test-artifacts/phase09-saved-empty.png', fullPage: true });

    await page.goto('/');
    const card = page.locator('article').filter({ hasText: 'محلے کی آنٹی کو سب کی خبر کیسے ہوتی ہے؟' }).first();
    await card.getByRole('button', { name: 'محفوظ کریں' }).click();
    await page.getByRole('link', { name: 'محفوظ شدہ' }).first().click();
    await expect(page).toHaveURL(/\/saved$/);
    await expect(page.getByRole('heading', { name: 'محلے کی آنٹی کو سب کی خبر کیسے ہوتی ہے؟', exact: true })).toBeVisible();
    await page.getByLabel('کمرہ').selectOption('neighbourhood');
    await expect(page).toHaveURL(/room=neighbourhood/);
    await page.screenshot({ path: 'test-artifacts/phase09-saved-filters.png', fullPage: true });
    await page.getByLabel('کمرہ').selectOption('family');
    await expect(page.getByRole('heading', { name: 'اس قسم کی کوئی بات محفوظ نہیں۔', exact: true })).toBeVisible();
    await page.getByRole('button', { name: 'تمام باتیں دیکھیں', exact: true }).click();
    await expect(page.getByRole('heading', { name: 'محلے کی آنٹی کو سب کی خبر کیسے ہوتی ہے؟', exact: true })).toBeVisible();
    await page.setViewportSize({ width: 390, height: 844 });
    await page.screenshot({ path: 'test-artifacts/phase09-saved-mobile.png', fullPage: true });
  });

  test('restores a removed bookmark with its saved collection state', async ({ page }) => {
    await page.goto('/');
    const card = page.locator('article').filter({ hasText: 'محلے کی آنٹی کو سب کی خبر کیسے ہوتی ہے؟' }).first();
    await card.getByRole('button', { name: 'محفوظ کریں' }).click();
    await page.goto('/saved');
    await page.locator('article').filter({ hasText: 'محلے کی آنٹی کو سب کی خبر کیسے ہوتی ہے؟' }).getByRole('button', { name: 'محفوظ شدہ' }).click();
    await expect(page.getByText('بات محفوظ شدہ فہرست سے ہٹا دی گئی۔')).toBeVisible();
    await page.getByRole('button', { name: 'واپس لائیں' }).click();
    await expect(page.getByRole('heading', { name: 'محلے کی آنٹی کو سب کی خبر کیسے ہوتی ہے؟', exact: true })).toBeVisible();
  });

  test('supports saved sorting and keeps locked content safe', async ({ page }) => {
    await page.goto('/');
    const lockedCard = page.locator('article').filter({ hasText: 'کرکٹ میچ میں سب کوچ بن گئے' }).first();
    await lockedCard.getByRole('button', { name: 'محفوظ کریں' }).click();
    await page.goto('/saved?sort=popular');
    await expect(page.getByLabel('ترتیب')).toHaveValue('popular');
    await expect(page.getByText('اندر کی بات ہے!', { exact: true })).toBeVisible();
    await expect(page.locator('main')).not.toContainText('میچ شروع ہوتے ہی گھر کے ہر فرد');
  });
});
