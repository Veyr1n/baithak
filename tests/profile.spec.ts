import { expect, test } from '@playwright/test';

async function resetLocalState(page: import('@playwright/test').Page) {
  await page.addInitScript(() => { if (!window.sessionStorage.getItem('phase12-reset')) { window.localStorage.clear(); window.sessionStorage.setItem('phase12-reset', 'true'); } });
}

test.describe('Baithak profiles', () => {
  test.beforeEach(async ({ page }) => resetLocalState(page));

  test('renders personal tabs and derives statistics from shared data', async ({ page }) => {
    await page.goto('/profile');
    await expect(page.getByRole('heading', { name: 'چھوٹی آپا', exact: true })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'میری باتیں', exact: true })).toBeVisible();
    await page.screenshot({ path: 'test-artifacts/phase12-profile-posts.png', fullPage: true });
    await page.getByRole('tab', { name: 'میرے تبصرے', exact: true }).click();
    await expect(page.getByRole('tabpanel', { name: 'میرے تبصرے' })).toBeVisible();
    await page.screenshot({ path: 'test-artifacts/phase12-profile-comments.png', fullPage: true });
    await page.getByRole('tab', { name: 'محفوظ شدہ', exact: true }).click();
    await expect(page.getByRole('tabpanel', { name: 'محفوظ شدہ' })).toContainText('تمام محفوظ شدہ باتیں دیکھیں');
    await page.getByRole('tab', { name: 'میرے تمغے', exact: true }).click();
    await expect(page.getByRole('heading', { name: 'میرے تمغے', exact: true })).toBeVisible();
    await expect(page.getByText(/تمغے حاصل ہیں/)).toBeVisible();
    await page.screenshot({ path: 'test-artifacts/phase12-achievements.png', fullPage: true });
  });

  test('edits the local profile without changing its internal id', async ({ page }) => {
    await page.goto('/profile');
    await page.getByRole('button', { name: 'اپنی پہچان بدلیں', exact: true }).click();
    await expect(page.getByRole('dialog', { name: 'اپنی پہچان بدلیں' })).toBeVisible();
    await page.screenshot({ path: 'test-artifacts/phase12-edit-profile.png', fullPage: true });
    await page.getByRole('dialog').getByLabel('آپ کا نام').fill('نئی بیٹھک والی');
    await page.getByRole('dialog').getByRole('button', { name: 'تبدیلیاں محفوظ کریں', exact: true }).click();
    await expect(page.getByText('آپ کی پہچان بدل گئی!', { exact: true })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'نئی بیٹھک والی', exact: true })).toBeVisible();
    await page.reload();
    await expect(page.getByRole('heading', { name: 'نئی بیٹھک والی', exact: true })).toBeVisible();
    const storedProfile = await page.evaluate(() => JSON.parse(window.localStorage.getItem('baithak:v1:profile') ?? '{}'));
    expect(storedProfile.id).toBe('user-choti-aapa');
  });

  test('shows public fictional profiles and safe unknown/anonymous states', async ({ page }) => {
    await page.goto('/users/user-neela-tota');
    await expect(page.getByRole('heading', { name: 'نیلا طوطا', exact: true })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'عوامی باتیں', exact: true })).toBeVisible();
    await page.screenshot({ path: 'test-artifacts/phase12-public-profile.png', fullPage: true });
    await page.goto('/users/not-a-real-user');
    await expect(page.getByRole('heading', { name: 'یہ گپ باز کہیں نہیں ملا۔', exact: true })).toBeVisible();
  });
});
