import { expect, test } from '@playwright/test';

async function reset(page: import('@playwright/test').Page, key = 'phase13-15-reset') {
  await page.addInitScript((storageKey) => {
    if (!window.sessionStorage.getItem(storageKey)) {
      window.localStorage.clear();
      window.sessionStorage.setItem(storageKey, 'true');
    }
  }, key);
}

test.describe('Baithak Phase 13 wallet', () => {
  test.beforeEach(async ({ page }) => reset(page, `wallet-${Date.now()}-${Math.random()}`));

  test('migrates the opening balance, claims daily tea once and persists transactions', async ({ page }) => {
    await page.goto('/wallet');
    await expect(page.getByRole('heading', { name: 'پیالیوں کا حساب', exact: true })).toBeVisible();
    await expect(page.getByRole('region', { name: 'چائے کا بیلنس' }).getByText('12 پیالیاں', { exact: true })).toBeVisible();
    await page.getByRole('button', { name: 'اپنی پیالی حاصل کریں', exact: true }).click();
    await expect(page.getByRole('button', { name: 'آج کی پیالی مل گئی!', exact: true })).toBeVisible();
    await expect(page.getByRole('region', { name: 'چائے کا بیلنس' }).getByText('13 پیالیاں', { exact: true })).toBeVisible();
    await expect(page.getByRole('button', { name: 'آج کی پیالی مل گئی!', exact: true })).toBeDisabled();
    await expect(page.getByText('روزانہ حاضری', { exact: true }).last()).toBeVisible();
    const wallet = await page.evaluate(() => JSON.parse(window.localStorage.getItem('baithak:v1:tea-wallet') ?? '{}'));
    expect(wallet.transactions.filter((transaction: { idempotencyKey: string }) => transaction.idempotencyKey.includes('daily-checkin')).length).toBe(1);
    await page.screenshot({ path: 'test-artifacts/phase13-wallet-daily.png', fullPage: true });
    await page.reload();
    await expect(page.getByRole('button', { name: 'آج کی پیالی مل گئی!', exact: true })).toBeDisabled();
  });

  test('unlocks a story once, updates the balance and survives refresh', async ({ page }) => {
    await page.goto('/');
    const card = page.locator('article').filter({ hasText: 'کرکٹ میچ میں سب کوچ بن گئے' }).first();
    await card.getByRole('button', { name: '2 پیالیوں سے کھولیں' }).click();
    await page.getByRole('dialog').getByRole('button', { name: 'جی، بات سنائیں' }).click();
    await expect(page.getByText('اندر کی بات کھل گئی!', { exact: true })).toBeVisible();
    await expect(card).toContainText('میچ شروع ہوتے ہی گھر کے ہر فرد');
    await page.goto('/wallet');
    await expect(page.getByRole('region', { name: 'چائے کا بیلنس' }).getByText('10 پیالیاں', { exact: true })).toBeVisible();
    await page.goto('/posts/post-entertainment-cricket-coaches');
    await expect(page.getByText('میچ شروع ہوتے ہی گھر کے ہر فرد', { exact: false })).toBeVisible();
    await page.reload();
    await expect(page.getByText('میچ شروع ہوتے ہی گھر کے ہر فرد', { exact: false })).toBeVisible();
    await page.screenshot({ path: 'test-artifacts/phase13-unlocked-story.png', fullPage: true });
  });
});

test.describe('Baithak outstanding Phase 07 and Phase 14', () => {
  test.beforeEach(async ({ page }) => reset(page, `phase07-14-${Date.now()}-${Math.random()}`));

  test('supports community poll participation and persistence', async ({ page }) => {
    await page.goto('/posts/post-neighbourhood-aunty-network');
    await expect(page.getByRole('heading', { name: 'محفل کی رائے', exact: true })).toBeVisible();
    await page.getByRole('button', { name: 'چائے کے ساتھ خبر' }).click();
    await expect(page.getByText(/%/).first()).toBeVisible();
    await page.reload();
    await expect(page.getByRole('button', { name: 'چائے کے ساتھ خبر' })).toHaveAttribute('aria-pressed', 'true');
    const votes = await page.evaluate(() => JSON.parse(window.localStorage.getItem('baithak:v1:poll-votes') ?? '[]'));
    expect(votes).toHaveLength(1);
    await page.screenshot({ path: 'test-artifacts/phase14-poll.png', fullPage: true });
  });

  test('supports comment voting, editing, deletion placeholders and reporting', async ({ page }) => {
    await page.goto('/posts/post-neighbourhood-aunty-network');
    await page.getByLabel('اپنی بات لکھیں').fill('میرا پہلا مقامی تبصرہ');
    await page.getByRole('button', { name: 'تبصرہ شامل کریں', exact: true }).click();
    const comment = page.locator('article[id^="comment-comment-"]').filter({ hasText: 'میرا پہلا مقامی تبصرہ' }).first();
    const commentId = await comment.getAttribute('id');
    await comment.getByRole('button', { name: 'تبصرے کو پسند کریں' }).click();
    await expect(comment).toContainText('1');
    await comment.getByRole('button', { name: 'ترمیم' }).click();
    await comment.getByLabel('تبصرہ بدلیں').fill('میرا بدلا ہوا مقامی تبصرہ');
    await page.locator(`#${commentId}`).getByRole('button', { name: 'محفوظ کریں' }).click();
    await expect(page.getByText('میرا بدلا ہوا مقامی تبصرہ', { exact: true })).toBeVisible();
    await page.locator(`#${commentId}`).getByRole('button', { name: 'حذف' }).click();
    await page.getByRole('dialog').getByRole('button', { name: 'حذف کریں' }).click();
    await expect(page.getByText('یہ تبصرہ حذف کر دیا گیا ہے۔', { exact: true }).first()).toBeVisible();
    const seedComment = page.locator('article[id^="comment-"]').filter({ hasText: 'یہ بات پڑھ کر چائے' }).first();
    await seedComment.getByRole('button', { name: 'رپورٹ' }).click();
    await page.getByRole('dialog').getByLabel('غلط معلومات').check();
    await page.getByRole('dialog').getByRole('button', { name: 'رپورٹ کریں' }).click();
    await expect(page.getByText('آپ کی رپورٹ اس آلے پر محفوظ ہو گئی ہے۔')).toBeVisible();
  });

  test('shows deterministic leaderboard and real achievement progress', async ({ page }) => {
    await page.goto('/leaderboard');
    await expect(page.locator('h1').getByText('ٹاپ گپ باز', { exact: true })).toBeVisible();
    await expect(page.getByText('پوائنٹس', { exact: false }).first()).toBeVisible();
    await page.screenshot({ path: 'test-artifacts/phase14-leaderboard.png', fullPage: true });
    await page.goto('/profile?tab=achievements');
    await expect(page.getByRole('heading', { name: 'میرے تمغے', exact: true })).toBeVisible();
    await expect(page.getByText('0 / 1', { exact: true }).first()).toBeVisible();
    await page.screenshot({ path: 'test-artifacts/phase14-achievements.png', fullPage: true });
  });
});

test.describe('Baithak Phase 15 notifications', () => {
  test.beforeEach(async ({ page }) => reset(page, `notifications-${Date.now()}-${Math.random()}`));

  test('creates a local notification for a successful daily reward and supports read state', async ({ page }) => {
    await page.goto('/wallet');
    await page.getByRole('button', { name: 'اپنی پیالی حاصل کریں', exact: true }).click();
    await page.goto('/notifications');
    await expect(page.getByRole('heading', { name: 'اطلاعات', exact: true })).toBeVisible();
    await expect(page.getByText('ایک اور پیالی حاضر ہے!', { exact: true })).toBeVisible();
    await page.screenshot({ path: 'test-artifacts/phase15-notifications-unread.png', fullPage: true });
    await page.getByRole('link', { name: /ایک اور پیالی حاضر ہے!/ }).click();
    await page.goto('/notifications');
    await page.getByRole('button', { name: 'نئی', exact: true }).click();
    await expect(page.getByText('سب خبریں پڑھ لیں!', { exact: true })).toBeVisible();
    await page.getByRole('button', { name: 'تمام', exact: true }).click();
    await expect(page.getByText('ایک اور پیالی حاضر ہے!', { exact: true })).toBeVisible();
    await page.screenshot({ path: 'test-artifacts/phase15-notifications-read.png', fullPage: true });
  });
});
