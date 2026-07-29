import { Page, Locator } from '@playwright/test';

export class BasePage {
  constructor(protected page: Page) {}

  async goto(url: string) {
    await this.page.goto(url, { waitUntil: 'domcontentloaded' });
  }

  async click(locator: Locator) {
    await locator.waitFor({ state: 'visible', timeout: 30000 });
    await locator.click();
  }

  async type(locator: Locator, value: string) {
    await locator.waitFor({ state: 'visible', timeout: 30000 });
    await locator.fill(value);
  }

  async waitForVisible(locator: Locator) {
    await locator.waitFor({ state: 'visible', timeout: 30000 });
  }

  async getText(locator: Locator) {
    await this.waitForVisible(locator);
    return locator.textContent();
  }
}
