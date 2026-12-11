import { expect, test } from '@playwright/test';

test('a public visitor can reach the Java question experience', async ({ page }) => {
  await page.goto('/');

  await expect(
    page.getByRole('heading', { name: /Build knowledge that stays with you/ }),
  ).toBeVisible();
  await page.getByRole('link', { name: 'Start learning Java' }).click();

  await expect(page).toHaveURL('/java');
  await page.getByRole('link', { name: 'Browse all questions' }).click();

  await expect(page).toHaveURL('/java/fundamentals');
  await page
    .getByRole('link', { name: /Is Java pass-by-value or pass-by-reference/ })
    .last()
    .click();

  await expect(page).toHaveURL(/\/java\/fundamentals\/is-java-pass-by-value-or-pass-by-reference$/);
  const questionHeading = page.getByRole('heading', {
    name: 'Is Java pass-by-value or pass-by-reference?',
  });
  await expect(questionHeading).toBeVisible();
  await expect(questionHeading).toBeFocused();
  await expect(page.getByRole('heading', { name: 'Testing and validation' })).toBeVisible();
});

test('unknown questions show a recovery state', async ({ page }) => {
  await page.goto('/java/fundamentals/not-a-published-question');

  await expect(
    page.getByRole('heading', { name: 'This learning page is unavailable' }),
  ).toBeVisible();
  await expect(page.getByRole('link', { name: 'Browse Java Fundamentals' })).toBeVisible();
});

test('the question collection navigation is keyboard reachable on a narrow viewport', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/java/fundamentals/is-java-pass-by-value-or-pass-by-reference');

  const collection = page.getByText('Questions in this stage');
  await expect(collection).toBeVisible();
  await collection.focus();
  await expect(collection).toBeFocused();
});
