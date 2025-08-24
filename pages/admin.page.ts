import { expect, Page } from '@playwright/test';
import { generateRandomString } from '../utils/page-utils';
import { generatePassword } from '../utils/page-utils';

export class AdminPage {
  readonly page: Page;
  readonly elements: any;

  constructor(page: Page) {
    this.page = page;

    // Define all page elements once to make locators reusable
    this.elements = {
      addUserButton: page.getByRole('button', { name: 'Add' }),
      searchButton: page.getByRole('button', { name: 'Search' }),
      userTableRows: page.locator('div.oxd-table-row'),
      systemUsersHeading: page.getByRole('heading', { name: 'System Users' }),
      addEmployeeNameInput: page.getByRole('textbox', { name: 'Type for hints...' }),
      addUsernameInput: page.getByRole('textbox').nth(2),
      passwordInput: page.getByRole('textbox').nth(3),
      confirmPasswordInput: page.getByRole('textbox').nth(4),
      selectUserRole: page.getByText('-- Select --').first(),
      selectEss: page.getByRole('option', { name: 'ESS' }),
      selectStatus: page.getByText('-- Select --'),
      selectEnabled: page.getByRole('option', { name: 'Enabled' }),
      selectEmployee: page.getByRole('option', { name: 'Orange Test' }),
      saveButton: page.getByRole('button', { name: 'Save' }),
      searchSystemUsers: page.getByRole('textbox').nth(1),
    };
  }

  /**
   * Adds a new user and verifies it appears in the System Users table
   */
  async addUserAndVerify() {
    const username = generateRandomString(8);  // Generate a random username
    const password = generatePassword(10);     // Generate a valid password

    // Add user: select role, status and fill required fields
    await this.elements.addUserButton.click();
    await this.selectOption(this.elements.selectUserRole, 'ESS');
    await this.selectOption(this.elements.selectStatus, 'Enabled');

    await this.elements.addEmployeeNameInput.fill("Orange Test"); // Fixed employee
    await this.elements.selectEmployee.waitFor({ state: 'visible' });
    await this.elements.selectEmployee.click();

    await this.elements.addUsernameInput.fill(username);
    await this.elements.passwordInput.fill(password);
    await this.elements.confirmPasswordInput.fill(password);

    await this.elements.saveButton.click(); // Save the new user

    // Verify the user appears in System Users table
    await this.elements.systemUsersHeading.scrollIntoViewIfNeeded();
    await expect(this.elements.systemUsersHeading).toBeVisible();

    await this.elements.searchSystemUsers.fill(username);
    await this.elements.searchButton.click();

    const userRow = this.elements.userTableRows.filter({ hasText: username });
    await expect(userRow).toHaveCount(1, { timeout: 20000 }); // Assert exactly 1 row found
  }

  /**
   * Generic method to select an option from a dropdown
   * @param dropdownLocator - locator for the dropdown
   * @param optionText - text of the option to select
   */
  async selectOption(dropdownLocator: any, optionText: string) {
    await dropdownLocator.click(); 
    const option = this.page.getByRole('option', { name: optionText });
    await option.waitFor({ state: 'visible' });
    await option.click();
  }
}


