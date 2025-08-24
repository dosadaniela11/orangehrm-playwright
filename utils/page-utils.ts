import { Page } from '@playwright/test';

/**
 * Navigate to the OrangeHRM login page
 * @param page - Playwright Page object
 */
export async function gotoLogin(page: Page) {
  await page.goto('https://opensource-demo.orangehrmlive.com/', { waitUntil: 'domcontentloaded' });
}

/**
 * Perform login with provided credentials
 * @param page - Playwright Page object
 * @param username - Username to login
 * @param password - Password to login
 */
export async function login(page: Page, username: string, password: string) {
  await gotoLogin(page);

  await page.getByPlaceholder('Username').fill(username);
  await page.getByPlaceholder('Password').fill(password);

  const loginBtn = page.getByRole('button', { name: 'Login' });
  await loginBtn.waitFor({ state: 'visible' });
  await loginBtn.scrollIntoViewIfNeeded();
  await loginBtn.click();
}

/**
 * Generate a random alphanumeric string
 * Useful for creating usernames or employee names
 * @param length - Desired string length
 * @returns Random string
 */
export function generateRandomString(length: number): string {
  const chars = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let result = '';
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

/**
 * Generate a random password that meets OrangeHRM requirements
 * Ensures at least 1 number is included
 * @param length - Desired password length (default 10)
 * @returns Random password string
 */
export function generatePassword(length: number = 10): string {
  const letters = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const numbers = '0123456789';
  let password = '';

  // Ensure at least one number
  password += numbers.charAt(Math.floor(Math.random() * numbers.length));

  // Fill the rest of the password with letters and numbers
  const chars = letters + numbers;
  for (let i = 1; i < length; i++) {
    password += chars.charAt(Math.floor(Math.random() * chars.length));
  }

  // Shuffle to randomize position of the guaranteed number
  return password.split('').sort(() => 0.5 - Math.random()).join('');
}
