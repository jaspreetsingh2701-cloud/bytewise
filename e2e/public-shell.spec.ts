import { expect, test } from '@playwright/test';

test('public shell supports global search and restores the persisted theme', async ({ page }) => {
  await page.addInitScript(() => {
    window.localStorage.setItem('bytewise-theme', 'dark');
  });
  await page.goto('/');

  await expect(page.getByRole('banner')).toBeVisible();
  await expect(page.getByRole('navigation', { name: 'Primary navigation' })).toBeVisible();
  await expect(page.locator('html')).toHaveClass(/dark/);
  await expect(page.getByRole('combobox', { name: 'Theme preference' })).toHaveValue('dark');

  await page
    .getByRole('searchbox', { name: 'Search published learning content' })
    .fill('pass-by-value');
  await page.getByRole('button', { name: 'Submit search' }).click();

  await expect(page).toHaveURL(/\/search\?q=pass-by-value/);
  await expect(page.getByRole('heading', { name: 'Search learning content' })).toBeVisible();
  await expect(
    page.getByRole('link', { name: /Is Java pass-by-value or pass-by-reference/ }),
  ).toBeVisible();
  await expect(page.locator('html')).toHaveClass(/dark/);
  await expect(page.getByRole('combobox', { name: 'Theme preference' })).toHaveValue('dark');
});

test('search provides a useful no-results state', async ({ page }) => {
  await page.goto('/search?q=not-a-real-topic');

  await expect(page.getByRole('heading', { name: 'No matching published content' })).toBeVisible();
});

test('mobile navigation keeps search and learning links reachable', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');

  const menu = page.locator('details').filter({ has: page.getByText('Open navigation menu') });
  await menu.locator('summary').click();

  await expect(page.getByRole('navigation', { name: 'Mobile primary navigation' })).toBeVisible();
  await expect(
    page.getByRole('searchbox', { name: 'Search published learning content' }),
  ).toBeVisible();
  await expect(
    page
      .getByRole('navigation', { name: 'Mobile primary navigation' })
      .getByRole('link', { name: 'Technologies', exact: true }),
  ).toBeVisible();
});

test('system theme follows the operating-system preference', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark' });
  await page.goto('/');

  await expect(page.locator('html')).toHaveClass(/dark/);

  await page.getByRole('combobox', { name: 'Theme preference' }).selectOption('light');
  await expect(page.locator('html')).not.toHaveClass(/dark/);
});

test('desktop navigation is reachable with the keyboard', async ({ page }) => {
  await page.goto('/');

  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Bytewise home' })).toBeFocused();

  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Home', exact: true })).toBeFocused();
});
