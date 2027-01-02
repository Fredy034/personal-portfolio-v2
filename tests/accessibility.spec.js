import AxeBuilder from '@axe-core/playwright';
import { PAGES } from '../src/Components/pages.js';
import { expect, test } from './fixtures.js';

for (const theme of ['light', 'dark']) {
  for (const { id } of PAGES) {
    test(`"${id}" has no accessibility failures or sideways scroll in ${theme} theme`, async ({ page }) => {
      await page.addInitScript((value) => localStorage.setItem('theme', value), theme);
      // Without animations, contrast is measured on the final colors.
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await page.goto(`/portfolio/${id}`);
      await expect(page.locator('html')).toHaveAttribute('data-theme', theme);
      await expect(page.locator('article.active')).toBeVisible();

      const { violations } = await new AxeBuilder({ page }).analyze();
      expect(violations.map(({ id: rule, nodes }) => `${rule}: ${nodes.map((node) => node.target)}`)).toEqual([]);

      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      expect(overflow).toBeLessThanOrEqual(0);
    });
  }
}
