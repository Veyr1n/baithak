import { expect, test } from '@playwright/test';

const title = 'میری نئی بیٹھک والی آزمائشی بات';
const story = 'یہ ایک مکمل مقامی کہانی ہے جس میں چائے، محلہ اور ہلکی پھلکی گپ شامل ہے۔';

async function resetLocalState(page: import('@playwright/test').Page) {
  await page.addInitScript(() => {
    if (!window.sessionStorage.getItem('baithak-phase08-reset')) {
      window.localStorage.clear();
      window.sessionStorage.setItem('baithak-phase08-reset', 'true');
    }
  });
}

async function fillCreateForm(page: import('@playwright/test').Page, nextTitle = title) {
  await page.getByLabel('بات کا عنوان').fill(nextTitle);
  await page.getByLabel('پوری کہانی سنائیں').fill(story);
}

test.describe('Baithak post management', () => {
  test.beforeEach(async ({ page }) => {
    await resetLocalState(page);
  });

  test('preselects a room, validates, previews and publishes one post', async ({ page }) => {
    await page.goto('/create?room=weddings&subcategory=baraat');
    await expect(page.getByRole('heading', { name: 'کچھ سنانا ہے؟', exact: true })).toBeVisible();
    await page.screenshot({ path: 'test-artifacts/phase08-create-empty.png', fullPage: true });
    await expect(page.getByLabel('کون سے کمرے کی بات ہے؟')).toHaveValue('weddings');
    await expect(page.getByLabel('کس موضوع پر بات کرنی ہے؟')).toHaveValue('baraat');

    await page.getByRole('button', { name: 'بات پھیلا دیں', exact: true }).click();
    await expect(page.getByText('براہ کرم بات کا عنوان لکھیں۔')).toBeVisible();
    await fillCreateForm(page);
    await page.screenshot({ path: 'test-artifacts/phase08-create-completed.png', fullPage: true });
    await page.getByRole('button', { name: 'ذرا دیکھ لیں', exact: true }).click();
    const preview = page.getByRole('dialog');
    await expect(preview).toContainText(title);
    await expect(preview).toContainText(story);
    await page.screenshot({ path: 'test-artifacts/phase08-create-preview.png', fullPage: true });
    await preview.getByRole('button', { name: 'کچھ تبدیلی کریں' }).click();

    await page.getByRole('button', { name: 'بات پھیلا دیں', exact: true }).click();
    await expect(page.getByRole('heading', { name: 'بات پہنچ گئی!', exact: true })).toBeVisible();
    await page.screenshot({ path: 'test-artifacts/phase08-publish-success.png', fullPage: true });
    await page.getByRole('button', { name: 'اپنی بات دیکھیں', exact: true }).click();
    await expect(page.getByRole('heading', { name: title, exact: true })).toBeVisible();
    await expect(page.getByText('بارات', { exact: true }).first()).toBeVisible();

    await page.reload();
    await expect(page.getByRole('heading', { name: title, exact: true })).toBeVisible();
  });

  test('supports room-dependent subcategories, anonymous publishing and drafts', async ({ page }) => {
    await page.goto('/create?room=weddings&subcategory=baraat');
    await page.getByLabel('کون سے کمرے کی بات ہے؟').selectOption('family');
    await expect(page.getByLabel('کس موضوع پر بات کرنی ہے؟')).toHaveValue('');
    await expect(page.getByLabel('کس موضوع پر بات کرنی ہے؟')).toContainText('سسرال');
    await fillCreateForm(page, 'گمنام خاندان کی آزمائشی بات');
    await page.getByRole('switch', { name: 'گمنام رہیں' }).check();
    await page.getByRole('button', { name: 'بعد کے لیے محفوظ کریں', exact: true }).click();
    await expect(page.getByText('آپ کی ادھوری بات محفوظ ہو گئی۔')).toBeVisible();

    await page.reload();
    await expect(page.getByRole('dialog')).toContainText('آپ کی ایک ادھوری بات موجود ہے۔');
    await page.getByRole('dialog').getByRole('button', { name: 'بات مکمل کریں', exact: true }).click();
    await expect(page.getByLabel('بات کا عنوان')).toHaveValue('گمنام خاندان کی آزمائشی بات');
    await page.getByRole('button', { name: 'بات پھیلا دیں', exact: true }).click();
    await page.getByRole('button', { name: 'اپنی بات دیکھیں', exact: true }).click();
    await expect(page.getByText('گمنام گپ باز', { exact: true })).toBeVisible();
    await expect(page.getByRole('main').getByText('چھوٹی آپا', { exact: true })).toHaveCount(0);
  });

  test('rejects unsupported image files without claiming attachment success', async ({ page }) => {
    await page.goto('/create');
    await page.locator('input[type="file"]').setInputFiles({ name: 'not-supported.gif', mimeType: 'image/gif', buffer: Buffer.from('gif') });
    await expect(page.getByText('صرف JPEG، PNG یا WebP تصویر شامل کی جا سکتی ہے۔')).toBeVisible();
  });

  test('edits an own post while preserving its identity and blocks another user', async ({ page }) => {
    await page.goto('/create?room=weddings&subcategory=baraat');
    await fillCreateForm(page, 'ترمیم سے پہلے والی آزمائشی بات');
    await page.getByRole('button', { name: 'بات پھیلا دیں', exact: true }).click();
    await page.getByRole('button', { name: 'اپنی بات دیکھیں', exact: true }).click();
    const createdUrl = page.url();
    await page.getByRole('button', { name: 'مزید اختیارات' }).click();
    await page.getByRole('menuitem', { name: 'بات میں تبدیلی کریں' }).click();
    await expect(page.getByRole('heading', { name: 'بات میں تبدیلی کریں', exact: true })).toBeVisible();
    await expect(page.getByLabel('بات کا عنوان')).toHaveValue('ترمیم سے پہلے والی آزمائشی بات');
    await page.screenshot({ path: 'test-artifacts/phase08-edit-form.png', fullPage: true });
    await page.getByLabel('بات کا عنوان').fill('ترمیم کے بعد والی آزمائشی بات');
    await page.getByRole('button', { name: 'تبدیلیاں محفوظ کریں', exact: true }).click();
    await expect(page).toHaveURL(createdUrl);
    await expect(page.getByRole('heading', { name: 'ترمیم کے بعد والی آزمائشی بات', exact: true })).toBeVisible();
    await expect(page.getByText('ترمیم شدہ', { exact: true })).toBeVisible();

    await page.goto('/posts/post-neighbourhood-tea-gathering/edit');
    await expect(page.getByRole('heading', { name: 'یہ بات آپ کی نہیں ہے', exact: true })).toBeVisible();
  });

  test('deletes an own local post and keeps it deleted after refresh', async ({ page }) => {
    await page.goto('/create');
    await fillCreateForm(page, 'حذف ہونے والی مقامی آزمائشی بات');
    await page.getByRole('button', { name: 'بات پھیلا دیں', exact: true }).click();
    await page.getByRole('button', { name: 'اپنی بات دیکھیں', exact: true }).click();
    const createdUrl = page.url();
    await page.getByRole('button', { name: 'مزید اختیارات' }).click();
    await page.getByRole('menuitem', { name: 'بات واپس لے لیں', exact: true }).click();
    const dialog = page.getByRole('dialog');
    await expect(dialog.getByRole('heading', { name: 'بات واپس لے لیں؟' })).toBeVisible();
    await page.screenshot({ path: 'test-artifacts/phase08-delete-dialog.png', fullPage: true });
    await dialog.getByRole('button', { name: 'نہیں، رہنے دیں' }).click();
    await expect(page.getByRole('heading', { name: 'حذف ہونے والی مقامی آزمائشی بات', exact: true })).toBeVisible();
    await page.getByRole('button', { name: 'مزید اختیارات' }).click();
    await page.getByRole('menuitem', { name: 'بات واپس لے لیں', exact: true }).click();
    await page.getByRole('dialog').getByRole('button', { name: 'جی، بات حذف کریں' }).click();
    await expect(page).toHaveURL(/\/rooms\/neighbourhood$/);
    await page.goto(createdUrl);
    await expect(page.getByRole('heading', { name: 'یہ بات نہیں ملی' })).toBeVisible();
  });
});
