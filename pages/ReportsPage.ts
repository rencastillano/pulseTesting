import { type Locator, type Page } from '@playwright/test';
import { BasePage } from './BasePage';

/** Sub-navigation inside the Reports section, keyed by report id. */
export type ReportKey = 'bir' | 'freeParkingTickets' | 'parkmateSummary' | 'manualSync';

export class ReportsPage extends BasePage {
  readonly reportsNavButton: Locator;

  /** Nav buttons, one per report. */
  readonly subNav: Record<ReportKey, Locator>;

  /** Page headings that only some reports render. */
  readonly headings: Pick<Record<ReportKey, Locator>, 'bir' | 'parkmateSummary' | 'manualSync'>;

  constructor(page: Page) {
    super(page);

    this.reportsNavButton = page.getByRole('button', { name: 'Reports' });

    this.subNav = {
      bir: page.getByRole('button', { name: 'BIR Accredited Reports' }),
      freeParkingTickets: page.getByRole('button', { name: 'Free Parking Tickets' }),
      parkmateSummary: page.getByRole('button', { name: 'Parkmate Summary Reports' }),
      manualSync: page.getByRole('button', { name: 'Manual Sync Reports' }),
    };

    this.headings = {
      bir: page.getByRole('heading', { name: 'BIR Accredited Reports' }),
      parkmateSummary: page.getByRole('heading', { name: 'Parkmate Summary Reports' }),
      manualSync: page.getByRole('heading', { name: 'Manual Sync Reports' }),
    };
  }

  async openFromSidebar(): Promise<void> {
    await this.reportsNavButton.click();
  }

  /** Opens any report by key — one method instead of one per report. */
  async selectReport(key: ReportKey): Promise<void> {
    await this.subNav[key].click();
  }

  async openBirReports(): Promise<void> {
    await this.selectReport('bir');
  }

  async openFreeParkingTickets(): Promise<void> {
    await this.selectReport('freeParkingTickets');
  }

  async openParkmateSummary(): Promise<void> {
    await this.selectReport('parkmateSummary');
  }

  async openManualSync(): Promise<void> {
    await this.selectReport('manualSync');
  }
}
