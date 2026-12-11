import { expect, test } from '@playwright/test';

test('sign-in page exposes accessible email and password fields', async ({
  page,
}) => {
  await page.goto('/sign-in');

  await expect(
    page.getByRole('heading', { name: 'Sign in to Bytewise' }),
  ).toBeVisible();
  await expect(page.getByLabel('Email address')).toHaveAttribute(
    'type',
    'email',
  );
  await expect(page.getByLabel('Password')).toHaveAttribute(
    'type',
    'password',
  );
  await expect(page.getByRole('button', { name: 'Sign in' })).toBeVisible();
  await expect(
    page.getByRole('link', { name: 'Create an account' }),
  ).toBeVisible();
});

test(
  'sign-up page exposes account creation fields and email confirmation guidance',
  async ({ page }) => {
    await page.goto('/sign-up');

    await expect(
      page.getByRole('heading', { name: 'Create your Bytewise account' }),
    ).toBeVisible();
    await expect(page.getByLabel('Email address')).toHaveAttribute(
      'type',
      'email',
    );
    await expect(page.getByLabel('Password')).toHaveAttribute(
      'minlength',
      '8',
    );
    await expect(page.getByLabel('Confirm password')).toHaveAttribute(
      'minlength',
      '8',
    );
    await expect(
      page.getByRole('button', { name: 'Create account' }),
    ).toBeVisible();
    await expect(page.getByRole('link', { name: 'Sign in' })).toBeVisible();
  },
);

test('sign-in validation feedback is announced accessibly', async ({
  page,
}) => {
  await page.goto('/sign-in?error=invalid-credentials');

  await expect(page.getByRole('alert')).toContainText(
    'The email address or password is incorrect.',
  );
});
