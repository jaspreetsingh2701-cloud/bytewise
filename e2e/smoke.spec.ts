import { expect, test } from '@playwright/test';

test('application shell is reachable', async ({ page }) => {
  await page.goto('/');

  await expect(page.getByRole('heading', { name: 'Bytewise' })).toBeVisible();
});
