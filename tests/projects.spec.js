import { ProjectsData } from '../src/Components/Portfolio/portfolioData.js';
import { expect, test } from './fixtures.js';

const getProjects = (page) =>
  page.getByRole('listitem').filter({ has: page.getByRole('heading', { level: 3 }) });

test.beforeEach(async ({ openSection }) => {
  await openSection('portfolio');
});

test('every project shows its links without hovering', async ({ page }) => {
  const projects = getProjects(page);
  await expect(projects).toHaveCount(ProjectsData.length);

  for (const [index, project] of ProjectsData.entries()) {
    const expected = [project.demo, project.github, project.figma].filter(Boolean);
    const links = projects.nth(index).getByRole('link');

    await expect(links).toHaveCount(expected.length);
    for (const [position, url] of expected.entries()) {
      await expect(links.nth(position)).toBeVisible();
      // toBeVisible accepts transparent elements, and these links were once hidden that way.
      expect(await links.nth(position).evaluate((link) => link.checkVisibility({ opacityProperty: true }))).toBe(true);
      await expect(links.nth(position)).toHaveAttribute('href', url);
    }
  }
});

test('a project link opens in a new tab', async ({ page }) => {
  const link = getProjects(page).first().getByRole('link').first();
  const [popup] = await Promise.all([page.waitForEvent('popup'), link.click()]);

  await expect(popup).toHaveURL(await link.getAttribute('href'));
  await expect(page).toHaveURL(/\/portfolio\/portfolio$/);
});

test('filters show only the chosen type of project', async ({ page, texts }) => {
  const filters = page.getByRole('group', { name: texts['portfolio-filter-label'] });
  const mobile = filters.getByRole('button', { name: texts['portfolio-filter-3'] });
  await mobile.click();

  await expect(mobile).toHaveAttribute('aria-pressed', 'true');
  await expect(getProjects(page)).toHaveCount(
    ProjectsData.filter((project) => project.type === 'mobile').length,
  );
});

test('the archive opens, closes with Escape and returns the focus', async ({ page, texts }) => {
  const open = page.getByRole('button', { name: texts['portfolio-subtitle-1'] });
  await open.click();

  const archive = page.getByRole('dialog', { name: texts['portfolio-modal-title'] });
  await expect(archive).toBeVisible();

  await page.keyboard.press('Escape');
  await expect(archive).toBeHidden();
  await expect(open).toBeFocused();
});
