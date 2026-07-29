import { Page } from '@playwright/test';
import { BasePage } from '../Base/BasePage';
import { config } from '../Utils/config';

export class HomePage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  get usernameInput() {
    return this.page.locator(
      'input[name="username"], input[id="username"], input[autocomplete="username"], input[placeholder*="Username" i], input[placeholder*="User Name" i]'
    );
  }

  get passwordInput() {
    return this.page.locator(
      'input[name="password"], input[id="password"], input[type="password"], input[autocomplete="current-password"]'
    );
  }

  get loginButton() {
    return this.page.locator(
      '//button[normalize-space()="Login"]'
    );
  }

  get signInButton() {
    return this.page.locator(
      '.btn.btn-primary.btn-medium'
    ).first();
  }

  get signOutButton() {
    return this.page.locator(
      ' .btn.btn-primary.btn-medium'
    ).first();
  }



async login() {
  // 1. Navigate to the base URL
  const response = await this.page.goto(config.baseUrl, {
    waitUntil: 'domcontentloaded',
    timeout: 60000,
  });

  if (!response || response.status() >= 400) {
    throw new Error(`Unable to load GreyHR page. Status: ${response?.status() ?? 'unknown'}`);
  }

  // 2. Wait for the app to redirect to the login page with a fresh login_challenge
  try {
    await this.page.waitForURL(
      (url) => url.pathname === '/uas/portal/auth/login' && url.searchParams.has('login_challenge'),
      { timeout: 30000 }
    );
  } catch (err) {
    // Capture debug info if the redirect never happens
    await this.page.screenshot({ path: 'login-redirect-failure.png', fullPage: true });
    throw new Error(
      `Did not redirect to login page with login_challenge. Current URL: ${this.page.url()}`
    );
  }


    await this.type(this.usernameInput, config.username);
    await this.type(this.passwordInput, config.password);
    await this.click(this.loginButton);
  }

  async clickSignIn() {
    await this.click(this.signInButton);
  }

  async clickSignOut() {
    await this.click(this.signOutButton);
  }


}
