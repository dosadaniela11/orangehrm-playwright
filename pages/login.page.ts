import { Page, expect } from '@playwright/test';
import { gotoLogin } from '../utils/page-utils';

export class LoginPage {
  readonly page: Page;
  readonly elements: any;

  constructor(page: Page) {
    this.page = page;

    this.elements = {
      usernameInput: page.locator('input[name="username"]'),
      passwordInput: page.locator('input[name="password"]'),
      loginButton: page.locator('button[type="submit"]'),
      dashboardHeading: page.getByRole('heading', { name: 'Dashboard' }),
      errorMessage: page.getByText('Invalid credentials')
    };
  }

  /** Navigate to the login page */
  async goto() {
    await gotoLogin(this.page);
  }

  /** Generic login function */
  async login(username: string, password: string) {
    await this.elements.usernameInput.fill(username);
    await this.elements.passwordInput.fill(password);
    await this.elements.loginButton.click();
  }

  /** Login with valid credentials and verify dashboard */
  async loginValid(username: string, password: string) {
    await this.login(username, password);
    await expect(this.elements.dashboardHeading).toBeVisible();
  }

  /** Login with invalid credentials and verify error message */
  async loginInvalid(username: string, password: string) {
    await this.login(username, password);
    await expect(this.elements.errorMessage).toBeVisible();
  }
}

