import { expect, test } from '@playwright/test';

async function resetLocalState(page: import('@playwright/test').Page) {
  await page.addInitScript(() => { if (!window.sessionStorage.getItem('phase11-reset')) { window.localStorage.clear(); window.sessionStorage.setItem('phase11-reset', 'true'); } });
}

test.describe('Baithak onboarding and local identity', () => {
  test.beforeEach(async ({ page }) => resetLocalState(page));

  test('walks through character, nickname and optional location steps', async ({ page }) => {
    await page.goto('/welcome');
    await expect(page.getByRole('heading', { name: 'بیٹھک میں خوش آمدید!', exact: true })).toBeVisible();
    await page.screenshot({ path: 'test-artifacts/phase11-welcome.png', fullPage: true });
    await page.getByRole('button', { name: 'بیٹھک میں شامل ہوں', exact: true }).click();
    await expect(page.getByRole('heading', { name: 'اپنی پہچان چنیں', exact: true })).toBeVisible();
    await page.screenshot({ path: 'test-artifacts/phase11-character.png', fullPage: true });
    await page.getByRole('radio', { name: /نیلا طوطا/ }).click();
    await page.getByRole('button', { name: 'اگلا مرحلہ', exact: true }).click();
    await page.getByLabel('آپ کا نام').fill('چائے کی ملکہ');
    await page.getByRole('button', { name: 'اگلا مرحلہ', exact: true }).click();
    await expect(page.getByRole('heading', { name: 'آپ کہاں سے ہیں؟', exact: true })).toBeVisible();
    await page.screenshot({ path: 'test-artifacts/phase11-location.png', fullPage: true });
    await page.getByLabel('صوبہ').selectOption('punjab');
    await page.getByLabel('شہر').selectOption('لاہور');
    await page.getByRole('button', { name: 'اگلا مرحلہ', exact: true }).click();
    await expect(page.getByRole('heading', { name: 'اب آپ بھی بیٹھک کا حصہ ہیں!', exact: true })).toBeVisible();
    await expect(page.getByText('چائے کی ملکہ', { exact: true })).toBeVisible();
    await page.screenshot({ path: 'test-artifacts/phase11-success.png', fullPage: true });

    const storedProfile = await page.evaluate(() => JSON.parse(window.localStorage.getItem('baithak:v1:profile') ?? '{}'));
    expect(storedProfile.id).toBe('user-choti-aapa');
    expect(storedProfile.characterId).toBe('neela-tota');
    expect(storedProfile.onboardingCompleted).toBe(true);
    await page.getByRole('button', { name: 'صحن میں چلیں', exact: true }).click();
    await page.goto('/profile');
    await expect(page.getByRole('heading', { name: 'چائے کی ملکہ', exact: true })).toBeVisible();
  });

  test('validates nickname and keeps the stable identity id', async ({ page }) => {
    await page.goto('/welcome');
    await page.getByRole('button', { name: 'بیٹھک میں شامل ہوں', exact: true }).click();
    await page.getByRole('button', { name: 'اگلا مرحلہ', exact: true }).click();
    await page.getByLabel('آپ کا نام').fill('x');
    await page.getByRole('button', { name: 'اگلا مرحلہ', exact: true }).click();
    await expect(page.getByText('نام کم از کم دو حروف', { exact: false })).toBeVisible();
    expect(await page.evaluate(() => window.localStorage.getItem('baithak:v1:profile'))).toBeNull();
  });
});
