import { test, expect } from '@playwright/test';
import { login } from '../utils/page-utils';

test('Admin user can login successfully and see the Dashboard', async ({ page }) => {
  await login(page, 'Admin', 'admin123');
  await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
});

test('Invalid login attempt shows error message', async ({ page }) => {
  await login(page, 'InvalidUser', 'wrongPassword');
  await expect(page.getByText('Invalid credentials')).toBeVisible();
});

test.afterEach(async ({ page }) => {
  await page.context().clearCookies();
  await page.evaluate(() => localStorage.clear());
  await page.close();
});