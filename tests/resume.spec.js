import { expect, test } from './fixtures.js';

for (const section of ['about', 'curriculum']) {
  test(`the full résumé opens from "${section}"`, async ({ page, texts, openSection }) => {
    await openSection(section);
    const link = page.getByRole('link', { name: texts['curriculum-subtitle-4'] });

    await expect(link).toBeVisible();
    const [popup] = await Promise.all([page.waitForEvent('popup'), link.click()]);
    await expect(popup).toHaveURL(await link.getAttribute('href'));
  });
}

test('the résumé button is visible without scrolling', async ({ page, texts, openSection }) => {
  await openSection('curriculum');
  await expect(page.getByRole('link', { name: texts['curriculum-subtitle-4'] })).toBeInViewport({ ratio: 1 });
});
