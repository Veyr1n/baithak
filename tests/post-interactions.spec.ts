import { expect, test } from '@playwright/test';

const firstPostTitle = 'محلے کی آنٹی کو سب کی خبر کیسے ہوتی ہے؟';
const secondPostTitle = 'خالہ نے پھر میری تنخواہ پوچھ لی!';

test.describe('Baithak post interactions', () => {
  test.beforeEach(async ({ page }) => {
    await page.addInitScript(() => {
      if (!window.sessionStorage.getItem('baithak-phase05-reset')) {
        window.localStorage.clear();
        window.sessionStorage.setItem('baithak-phase05-reset', 'true');
      }
    });
    await page.goto('/');
  });

  test('keeps vote states and displayed scores synchronized after refresh', async ({ page }) => {
    const card = page.locator('article').filter({ hasText: firstPostTitle }).first();
    const score = card.locator('span[aria-live="polite"]').first();

    await expect(score).toHaveText('126');
    await card.getByRole('button', { name: 'پسند کا ووٹ دیں', exact: true }).click();
    await expect(score).toHaveText('127');
    await expect(card.getByRole('button', { name: 'اپنا ووٹ واپس لیں' })).toBeVisible();

    await card.getByRole('button', { name: 'اپنا ووٹ واپس لیں' }).click();
    await expect(score).toHaveText('126');
    await card.getByRole('button', { name: 'ناپسند کا ووٹ دیں', exact: true }).click();
    await expect(score).toHaveText('125');
    await card.getByRole('button', { name: 'پسند کا ووٹ دیں', exact: true }).click();
    await expect(score).toHaveText('127');

    await page.reload();
    const refreshedCard = page.locator('article').filter({ hasText: firstPostTitle }).first();
    await expect(refreshedCard.locator('span[aria-live="polite"]').first()).toHaveText('127');
    await expect(refreshedCard.getByRole('button', { name: 'اپنا ووٹ واپس لیں' })).toBeVisible();
  });

  test('selects, changes and removes reactions with seed counts', async ({ page }) => {
    const card = page.locator('article').filter({ hasText: firstPostTitle }).first();
    const pickerTrigger = card.getByRole('button', { name: 'ردعمل چنیں' });

    await pickerTrigger.click();
    await expect(card.getByRole('button', { name: 'حد ہو گئی! 24' })).toBeVisible();
    await card.getByRole('button', { name: 'حد ہو گئی! 24' }).click();

    await pickerTrigger.click();
    await expect(card.getByRole('button', { name: 'حد ہو گئی! 25' })).toHaveAttribute('aria-pressed', 'true');
    await card.getByRole('button', { name: 'چائے لاؤ 8' }).click();

    await pickerTrigger.click();
    await expect(card.getByRole('button', { name: 'چائے لاؤ 9' })).toHaveAttribute('aria-pressed', 'true');
    await page.reload();
    const refreshedCard = page.locator('article').filter({ hasText: firstPostTitle }).first();
    await refreshedCard.getByRole('button', { name: 'ردعمل چنیں' }).click();
    await expect(refreshedCard.getByRole('button', { name: 'چائے لاؤ 9' })).toHaveAttribute('aria-pressed', 'true');
    await refreshedCard.getByRole('button', { name: 'چائے لاؤ 9' }).click();

    await refreshedCard.getByRole('button', { name: 'ردعمل چنیں' }).click();
    await expect(refreshedCard.getByRole('button', { name: 'چائے لاؤ 8' })).toHaveAttribute('aria-pressed', 'false');
  });

  test('persists saving, supports undo hide, and closes the action menu safely', async ({ page }) => {
    const card = page.locator('article').filter({ hasText: secondPostTitle }).first();
    const menuTrigger = card.getByRole('button', { name: 'مزید اختیارات' });

    await menuTrigger.click();
    await expect(page.getByRole('menu')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.getByRole('menu')).toBeHidden();
    await menuTrigger.click();
    await page.getByRole('heading', { name: 'بیٹھک کی تازہ باتیں' }).click();
    await expect(page.getByRole('menu')).toBeHidden();

    const ownCard = page.locator('article').filter({ hasText: firstPostTitle }).first();
    await ownCard.getByRole('button', { name: 'مزید اختیارات' }).click();
    await expect(page.getByRole('menuitem', { name: 'بات میں تبدیلی کریں' })).toBeVisible();
    await expect(page.getByRole('menuitem', { name: /بات واپس لے لیں/ })).toBeDisabled();
    await page.keyboard.press('Escape');

    await card.getByRole('button', { name: 'محفوظ کریں' }).click();
    await expect(page.getByText('بات محفوظ ہو گئی!')).toBeVisible();
    await expect(card.getByRole('button', { name: 'محفوظ شدہ' })).toBeVisible();
    await page.reload();
    let refreshedCard = page.locator('article').filter({ hasText: secondPostTitle }).first();
    await expect(refreshedCard.getByRole('button', { name: 'محفوظ شدہ' })).toBeVisible();
    await refreshedCard.getByRole('button', { name: 'محفوظ شدہ' }).click();
    await expect(page.getByText('بات محفوظ شدہ فہرست سے ہٹا دی گئی۔')).toBeVisible();
    await page.reload();
    refreshedCard = page.locator('article').filter({ hasText: secondPostTitle }).first();
    await expect(refreshedCard.getByRole('button', { name: 'محفوظ کریں' })).toBeVisible();

    await refreshedCard.getByRole('button', { name: 'مزید اختیارات' }).click();
    await page.getByRole('menuitem', { name: 'یہ بات نہ دکھائیں' }).click();
    await expect(page.locator('article').filter({ hasText: secondPostTitle })).toHaveCount(0);
    await expect(page.getByText('یہ بات چھپا دی گئی ہے۔')).toBeVisible();
    await page.getByRole('button', { name: 'واپس دکھائیں' }).click();
    await expect(page.getByText('بات دوبارہ دکھا دی گئی ہے۔')).toBeVisible();
    await expect(page.locator('article').filter({ hasText: secondPostTitle })).toHaveCount(1);
  });

  test('validates local reports and prevents duplicate reports', async ({ page }) => {
    const card = page.locator('article').filter({ hasText: secondPostTitle }).first();
    await card.getByRole('button', { name: 'مزید اختیارات' }).click();
    await page.getByRole('menuitem', { name: 'یہ بات ٹھیک نہیں' }).click();

    const dialog = page.getByRole('dialog');
    await expect(dialog.getByRole('heading', { name: 'یہ بات ٹھیک نہیں؟' })).toBeVisible();
    await dialog.getByRole('button', { name: 'رپورٹ کریں' }).click();
    await expect(dialog.getByText('براہ کرم رپورٹ کی وجہ منتخب کریں۔').first()).toBeVisible();
    await dialog.getByLabel('غلط معلومات').check();
    await dialog.getByRole('button', { name: 'رپورٹ کریں' }).click();
    await expect(page.getByText('آپ کی رپورٹ اس آلے پر محفوظ ہو گئی ہے۔')).toBeVisible();
    await expect(dialog).toBeHidden();

    await page.reload();
    const refreshedCard = page.locator('article').filter({ hasText: secondPostTitle }).first();
    await refreshedCard.getByRole('button', { name: 'مزید اختیارات' }).click();
    await page.getByRole('menuitem', { name: 'یہ بات ٹھیک نہیں' }).click();
    await expect(page.getByText('آپ یہ بات پہلے رپورٹ کر چکے ہیں۔')).toBeVisible();
    await expect(page.getByRole('dialog').getByRole('button', { name: 'رپورٹ کریں' })).toBeDisabled();
  });

  test('uses the share fallback and preserves locked-post safety', async ({ page }) => {
    await page.evaluate(() => {
      Object.defineProperty(navigator, 'share', { configurable: true, value: undefined });
      Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText: async () => undefined } });
    });

    const card = page.locator('article').filter({ hasText: secondPostTitle }).first();
    await card.getByRole('button', { name: 'بات آگے پہنچائیں' }).click();
    await expect(page.getByText('بات کا لنک نقل ہو گیا!')).toBeVisible();
    await page.evaluate(() => {
      Object.defineProperty(navigator, 'clipboard', { configurable: true, value: undefined });
    });
    await card.getByRole('button', { name: 'بات آگے پہنچائیں' }).click();
    const shareDialog = page.getByRole('dialog');
    await expect(shareDialog.getByLabel('بات کا لنک')).toHaveValue(/\/posts\//);
    await shareDialog.getByRole('button', { name: 'بند کریں' }).click();

    const lockedCard = page.locator('article').filter({ hasText: 'کرکٹ میچ میں سب کوچ بن گئے' }).first();
    await expect(lockedCard).toContainText('اندر کی بات ہے!');
    await expect(lockedCard).not.toContainText('میچ شروع ہوتے ہی گھر کے ہر فرد');
    await lockedCard.getByRole('button', { name: '2 پیالیوں سے کھولیں' }).click();
    const unlockDialog = page.getByRole('dialog');
    await expect(unlockDialog).toContainText('اندر کی بات سنیں گے؟');
    await expect(unlockDialog.getByRole('button', { name: 'جی، بات سنائیں' })).toBeEnabled();
    await expect(unlockDialog).toContainText('یہ مقامی تجربہ ہے۔');
  });

  test('keeps controls usable on mobile and avoids horizontal overflow', async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 800 });
    await page.goto('/');
    const card = page.locator('article').first();
    await expect(card.getByRole('button', { name: 'پسند کا ووٹ دیں', exact: true })).toBeVisible();
    await expect(card.getByRole('button', { name: 'ردعمل چنیں' })).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth)).toBe(true);
  });

  test('does not emit unexpected application errors in the browser console', async ({ page }) => {
    const pageErrors: string[] = [];
    const consoleErrors: string[] = [];
    page.on('pageerror', (error) => pageErrors.push(error.message));
    page.on('console', (message) => {
      if (message.type() === 'error' && !message.text().includes('WebSocket connection')) {
        consoleErrors.push(message.text());
      }
    });
    await page.goto('/');
    await expect(page.getByRole('heading', { name: 'آج بیٹھک میں کیا چل رہا ہے؟' })).toBeVisible();
    expect(pageErrors).toEqual([]);
    expect(consoleErrors).toEqual([]);
  });
});

test('captures Phase 05 interaction review artifacts', async ({ page }) => {
  await page.addInitScript(() => window.localStorage.clear());
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');

  const firstCard = page.locator('article').filter({ hasText: firstPostTitle }).first();
  const secondCard = page.locator('article').filter({ hasText: secondPostTitle }).first();
  const lockedCard = page.locator('article').filter({ hasText: 'کرکٹ میچ میں سب کوچ بن گئے' }).first();

  await firstCard.screenshot({ path: 'test-artifacts/phase05-standard-card.png' });
  await firstCard.getByRole('button', { name: 'پسند کا ووٹ دیں', exact: true }).click();
  await firstCard.screenshot({ path: 'test-artifacts/phase05-upvoted-card.png' });
  await firstCard.getByRole('button', { name: 'اپنا ووٹ واپس لیں' }).click();
  await firstCard.getByRole('button', { name: 'ناپسند کا ووٹ دیں', exact: true }).click();
  await firstCard.screenshot({ path: 'test-artifacts/phase05-downvoted-card.png' });
  await firstCard.getByRole('button', { name: 'ردعمل چنیں' }).click();
  await expect(firstCard.getByRole('button', { name: 'حد ہو گئی! 24' })).toBeVisible();
  await page.screenshot({ path: 'test-artifacts/phase05-reaction-picker.png', fullPage: false });
  await firstCard.getByRole('button', { name: 'حد ہو گئی! 24' }).click();
  await firstCard.screenshot({ path: 'test-artifacts/phase05-selected-reaction.png' });
  await firstCard.getByRole('button', { name: 'محفوظ کریں' }).click();
  await firstCard.screenshot({ path: 'test-artifacts/phase05-saved-card.png' });
  await secondCard.getByRole('button', { name: 'مزید اختیارات' }).click();
  await secondCard.screenshot({ path: 'test-artifacts/phase05-action-menu.png' });
  await page.getByRole('menuitem', { name: 'یہ بات ٹھیک نہیں' }).click();
  await page.screenshot({ path: 'test-artifacts/phase05-report-dialog.png', fullPage: false });
  await page.getByRole('button', { name: 'رہنے دیں' }).click();
  await lockedCard.getByRole('button', { name: '2 پیالیوں سے کھولیں' }).click();
  await page.screenshot({ path: 'test-artifacts/phase05-locked-dialog.png', fullPage: false });
  await page.getByRole('button', { name: 'ابھی رہنے دیں' }).click();

  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto('/');
  await page.locator('article').first().screenshot({ path: 'test-artifacts/phase05-mobile-card.png' });
});
