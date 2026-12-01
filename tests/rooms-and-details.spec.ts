import { expect, test } from '@playwright/test';

test.describe('Baithak rooms and post details', () => {
  test.beforeEach(async ({ page }) => {
    await page.addInitScript(() => {
      if (!window.sessionStorage.getItem('baithak-phase06-07-reset')) {
        window.localStorage.clear();
        window.sessionStorage.setItem('baithak-phase06-07-reset', 'true');
      }
    });
  });

  test('renders every reusable room with its own header and eight seeded posts', async ({ page }) => {
    const rooms = [
      ['neighbourhood', 'گھر اور محلہ'],
      ['family', 'خاندان اور رشتے'],
      ['weddings', 'شادی بیاہ'],
      ['workplace', 'دفتر اور کاروبار'],
      ['education', 'تعلیمی ادارے'],
      ['entertainment', 'شوبز اور کھیل'],
      ['organizations', 'ادارے اور کمپنیاں'],
      ['random', 'متفرق'],
    ] as const;

    for (const [roomId, roomTitle] of rooms) {
      await page.goto(`/rooms/${roomId}`);
      await expect(page.getByRole('heading', { name: roomTitle, exact: true })).toBeVisible();
      await expect(page.getByRole('navigation', { name: 'صفحہ راستہ' }).getByRole('link', { name: 'صحن', exact: true })).toBeVisible();
      await expect(page.locator('article')).toHaveCount(8);
    }
  });

  test('keeps room topic and global filters in the URL and scopes the feed', async ({ page }) => {
    await page.goto('/rooms/weddings?subcategory=baraat&sort=trending&province=punjab');
    await expect(page.getByRole('heading', { name: 'شادی بیاہ', exact: true })).toBeVisible();
    await expect(page).toHaveURL(/subcategory=baraat/);
    await expect(page).toHaveURL(/sort=trending/);
    await expect(page).toHaveURL(/province=punjab/);
    await expect(page.locator('article')).toHaveCount(1);
    await expect(page.locator('article').first()).toContainText('بارات');

    await page.getByRole('button', { name: 'کچھ سنانا ہے؟', exact: true }).click();
    await expect(page).toHaveURL(/\/create\?room=weddings&subcategory=baraat/);
  });

  test('shows the complete open post and persists a local discussion comment', async ({ page }) => {
    await page.goto('/posts/post-neighbourhood-aunty-network');
    await expect(page.getByRole('heading', { name: 'محلے کی آنٹی کو سب کی خبر کیسے ہوتی ہے؟', exact: true })).toBeVisible();
    await expect(page.getByText('آج ہمارے محلے میں ایک عجیب بات ہوئی۔', { exact: false })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'گفتگو میں شامل ہوں' })).toBeVisible();

    const comment = 'یہ میری مقامی بیٹھک کی آزمائشی بات ہے۔';
    await page.getByLabel('اپنی بات لکھیں').fill(comment);
    await page.getByRole('button', { name: 'تبصرہ شامل کریں', exact: true }).click();
    await expect(page.getByText(comment, { exact: true })).toBeVisible();
    await expect(page.getByText('آپ کی بات گفتگو میں شامل ہو گئی۔')).toBeVisible();

    await page.reload();
    await expect(page.getByText(comment, { exact: true })).toBeVisible();
  });

  test('supports replies and keeps locked post content private', async ({ page }) => {
    await page.goto('/posts/post-neighbourhood-aunty-network');
    await page.getByRole('button', { name: 'جواب دیں', exact: true }).first().click();
    await page.getByLabel('اپنا جواب لکھیں').fill('یہ جواب بھی مقامی طور پر محفوظ ہے۔');
    await page.getByRole('button', { name: 'جواب شامل کریں', exact: true }).click();
    await expect(page.getByText('یہ جواب بھی مقامی طور پر محفوظ ہے۔', { exact: true })).toBeVisible();

    await page.goto('/posts/post-entertainment-cricket-coaches');
    await expect(page.getByText('اندر کی بات ہے!', { exact: true })).toBeVisible();
    await expect(page.locator('main')).not.toContainText('میچ شروع ہوتے ہی گھر کے ہر فرد');
    await expect(page.getByRole('heading', { name: 'گفتگو میں شامل ہوں' })).toBeVisible();
  });

  test('handles unknown post details and captures room/detail review artifacts', async ({ page }) => {
    await page.goto('/posts/not-a-real-post');
    await expect(page.getByRole('heading', { name: 'یہ بات نہیں ملی' })).toBeVisible();

    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/rooms/neighbourhood');
    await page.screenshot({ path: 'test-artifacts/phase06-room-neighbourhood.png', fullPage: true });
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/rooms/neighbourhood');
    await expect(page.getByRole('heading', { name: 'گھر اور محلہ', exact: true })).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth)).toBe(true);
    await page.screenshot({ path: 'test-artifacts/phase06-room-mobile.png', fullPage: true });
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/rooms/weddings?subcategory=baraat');
    await page.screenshot({ path: 'test-artifacts/phase06-room-topic.png', fullPage: true });
    await page.goto('/posts/post-family-salary-question');
    await page.screenshot({ path: 'test-artifacts/phase07-post-detail.png', fullPage: true });
    await page.getByLabel('اپنی بات لکھیں').fill('گفتگو کی تصویر کے لیے ایک بات۔');
    await page.screenshot({ path: 'test-artifacts/phase07-post-comments.png', fullPage: true });
  });
});
