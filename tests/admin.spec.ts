import { test } from '@playwright/test';
import { login } from '../utils/page-utils';
import { DashboardPage } from '../pages/dashboard.page';
import { AdminPage } from '../pages/admin.page';

let dashboardPage: DashboardPage;
let adminPage: AdminPage;

test.beforeEach(async ({ page }) => {
  await login(page, 'Admin', 'admin123');
  dashboardPage = new DashboardPage(page);
  await dashboardPage.goToAdmin();
  adminPage = new AdminPage(page);
});

test('Create and verify the new user is displayed in the system', async ({ page }) => {
  await adminPage.addUserAndVerify();
});

// Clean up after each test
test.afterEach(async ({ page }) => {
  // Clear cookies and localStorage 
  await page.context().clearCookies();
  await page.evaluate(() => localStorage.clear());

  // Close the current page 
  await page.close();
});


