import { type Locator, type Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class PaymentsPage extends BasePage {
  readonly paymentsNavButton: Locator;
  readonly heading: Locator;
  readonly searchInput: Locator;

  constructor(page: Page) {
    super(page);

    this.paymentsNavButton = page.getByRole('button', { name: 'Payments' });
    this.heading = page.getByRole('heading', { name: 'Payments', exact: true });
    this.searchInput = page.getByRole('textbox', { name: 'Search by reference number or' });
  }

  async openFromSidebar(): Promise<void> {
    await this.paymentsNavButton.click();
  }

  async search(term: string): Promise<void> {
    await this.searchInput.fill(term);
  }

  /** Payment rows containing a reference number. */
  paymentRows(reference: string): Locator {
    return this.page.getByText(reference);
  }
}
