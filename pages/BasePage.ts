import { expect, type Locator, type Page } from '@playwright/test';

/**
 * Shared behaviour for every page object.
 * Page objects never assert on their own state beyond the helpers here —
 * tests own the expectations, pages own the locators and actions.
 */
export class BasePage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async goto(path = '/login'): Promise<void> {
    await this.page.goto(path);
  }

  async waitForUrl(pattern: string | RegExp): Promise<void> {
    await expect(this.page).toHaveURL(pattern);
  }

  /**
   * Log out from wherever the sidebar is currently rendered.
   * Every authenticated page in this app shows the same Logout button,
   * so it lives here instead of being duplicated in five page objects.
   */
  async logout(): Promise<void> {
    await this.page.getByRole('button', { name: 'Logout' }).click();
  }

  /** Escape hatch for specs that need a locator the page object lacks. */
  protected locator(selector: string): Locator {
    return this.page.locator(selector);
  }
}
