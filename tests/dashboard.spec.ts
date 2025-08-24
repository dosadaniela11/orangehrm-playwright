import { test } from '@playwright/test';
import { LoginPage } from '../pages/login.page';
import { DashboardPage } from '../pages/dashboard.page';
import { AdminPage } from '../pages/admin.page';

let loginPage: LoginPage;
let dashboardPage: DashboardPage;
let adminPage: AdminPage;

test.beforeEach(async ({ page }) => {
  loginPage = new LoginPage(page);
  dashboardPage = new DashboardPage(page);
  adminPage = new AdminPage(page);

  await loginPage.goto();
  await loginPage.loginValid('Admin', 'admin123');
});

test('Dashboard should be visible after successful login', async () => {
  await dashboardPage.verifyDashboardVisible();
});

test('Admin page should be accessible from Dashboard', async () => {
  adminPage = await dashboardPage.goToAdmin();
});

test.afterEach(async ({ page }) => {
  await page.context().clearCookies();
  await page.evaluate(() => localStorage.clear());
  await page.close();
});

