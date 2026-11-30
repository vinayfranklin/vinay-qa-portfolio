import { test, expect } from '@playwright/test';

test('valid user can sign in', async ({ page }) => {
  await page.goto('/');
  await page.getByLabel('Email').fill('qa@example.com');
  await page.getByLabel('Password').fill('Password123!');
  await page.getByRole('button', { name: 'Sign in' }).click();
  await expect(page.getByRole('status')).toHaveText('Welcome, QA user');
});

test('invalid credentials are rejected', async ({ page }) => {
  await page.goto('/');
  await page.getByLabel('Email').fill('wrong@example.com');
  await page.getByLabel('Password').fill('bad-password');
  await page.getByRole('button', { name: 'Sign in' }).click();
  await expect(page.getByRole('status')).toHaveText('Invalid credentials');
});
