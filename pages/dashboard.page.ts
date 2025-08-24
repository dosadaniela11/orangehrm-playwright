import { expect, Page } from '@playwright/test';
import { AdminPage } from './admin.page';

export class DashboardPage {
  readonly page: Page;
  readonly elements: any;

  constructor(page: Page) {
    this.page = page;

    this.elements = {
      dashboardHeading: page.getByRole('heading', { name: 'Dashboard' }),
      adminMenu: page.getByRole('link', { name: 'Admin' }),
    };
  }

  // Verifies that the dashboard is visible
  async verifyDashboardVisible() {
    await expect(this.elements.dashboardHeading).toBeVisible();
  }

  // Navigates to the Admin page
  async goToAdmin(): Promise<AdminPage> {
    await this.elements.adminMenu.click();
    const adminPage = new AdminPage(this.page);
    await expect(adminPage.elements.systemUsersHeading).toBeVisible();
    return adminPage;
  }
}
