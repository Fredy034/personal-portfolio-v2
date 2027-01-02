import { expect, test } from './fixtures.js';

const EMAIL = 'fredy034@hotmail.com';

test.beforeEach(async ({ openSection }) => {
  await openSection('contact');
});

test('the form opens an email with the name and message filled in', async ({ page, texts }) => {
  // An email link never loads a page, so the browser is asked which address was requested.
  const session = await page.context().newCDPSession(page);
  await session.send('Page.enable');
  const requested = new Promise((resolve) => {
    session.once('Page.frameRequestedNavigation', ({ url }) => resolve(url));
  });

  await page.getByLabel(texts['contact-name']).fill('Ana & Co');
  await page.getByLabel(texts['contact-message']).fill('Hola\n¿Hablamos?');
  await page.getByRole('button', { name: texts['contact-button'] }).click();

  const email = new URL(await requested);
  expect(email.protocol + email.pathname).toBe(`mailto:${EMAIL}`);
  expect(email.searchParams.get('subject')).toBe(`${texts['contact-email-subject']} Ana & Co`);
  expect(email.searchParams.get('body')).toBe('Hola\r\n¿Hablamos?');
  await expect(page.locator('.form-status')).toHaveText(texts['contact-status-opened'].replace('{{email}}', EMAIL));
});

test('an empty form asks for the name and does not open an email', async ({ page, texts }) => {
  await page.getByRole('button', { name: texts['contact-button'] }).click();

  await expect(page.getByLabel(texts['contact-name'])).toBeFocused();
  await expect(page.locator('.form-status')).toBeEmpty();
});

test('the email address can be copied', async ({ page, context, texts }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.getByRole('button', { name: texts['contact-copy'] }).click();

  await expect(page.locator('.form-status')).toHaveText(texts['contact-status-copied'].replace('{{email}}', EMAIL));
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(EMAIL);
});
