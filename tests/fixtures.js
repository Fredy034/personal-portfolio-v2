import { readFileSync } from 'node:fs';
import { test as base } from '@playwright/test';

export { expect } from '@playwright/test';

const readTexts = (language) =>
  JSON.parse(readFileSync(new URL(`../locales/${language}.json`, import.meta.url), 'utf8'));

export const test = base.extend({
  // The site's own texts in the language of the visitor's browser.
  texts: async ({ locale }, use) => {
    await use(readTexts(locale.slice(0, 2)));
  },

  // No test depends on another site: external pages get an empty answer.
  context: async ({ context, baseURL }, use) => {
    await context.route(
      (url) => url.protocol.startsWith('http') && url.origin !== baseURL,
      (route) => route.fulfill({ contentType: 'text/html', body: '<title>External page</title>' }),
    );
    await use(context);
  },

  // Opens the home page and goes to a section through the menu, like a visitor.
  openSection: async ({ page, texts }, use) => {
    await use(async (id) => {
      await page.goto('/');
      await page
        .getByRole('navigation', { name: texts['navbar-label'] })
        .locator(`a[href="/portfolio/${id}"]`)
        .click();
      await page.waitForURL(`**/portfolio/${id}`);
    });
  },
});
