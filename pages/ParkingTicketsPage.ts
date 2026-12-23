import { type Locator, type Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class ParkingTicketsPage extends BasePage {
  readonly parkingTicketsNavButton: Locator;
  readonly heading: Locator;
  readonly searchInput: Locator;

  constructor(page: Page) {
    super(page);

    this.parkingTicketsNavButton = page.getByRole('button', { name: 'Parking Tickets' });
    this.heading = page.getByRole('heading', { name: 'Parking Tickets', exact: true });
    this.searchInput = page.getByRole('textbox', { name: 'Search plate number...' });
  }

  async openFromSidebar(): Promise<void> {
    await this.parkingTicketsNavButton.click();
  }

  async search(plateNumber: string): Promise<void> {
    await this.searchInput.fill(plateNumber);
  }

  /** Ticket rows containing a plate number. */
  ticketRows(plateNumber: string): Locator {
    return this.page.getByText(plateNumber);
  }
}
