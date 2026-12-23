import { type Locator, type Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class DashboardPage extends BasePage {
  readonly heading: Locator;
  readonly companyPerformanceHeading: Locator;

  constructor(page: Page) {
    super(page);

    this.heading = page.getByRole('heading', { name: 'Super admin Dashboard' });
    this.companyPerformanceHeading = page.getByRole('heading', {
      name: 'Company Performance Overview',
    });
  }

  /**
   * Landing page after a successful sign-in. Deliberately has no goto():
   * you only ever arrive here by logging in.
   */
  async expectLoaded(): Promise<void> {
    await this.heading.waitFor();
  }
}
