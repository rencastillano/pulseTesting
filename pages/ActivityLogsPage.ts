import { type Locator, type Page } from '@playwright/test';
import { BasePage } from './BasePage';
import type { ActivityLogFilter } from '../data/testData';

export class ActivityLogsPage extends BasePage {
  readonly activityLogsNavButton: Locator;
  readonly heading: Locator;
  readonly filterButton: Locator;
  readonly dateInput: Locator;
  readonly userSelect: Locator;
  readonly facilitySelect: Locator;
  readonly applyButton: Locator;
  readonly clearButton: Locator;
  readonly searchInput: Locator;

  constructor(page: Page) {
    super(page);

    this.activityLogsNavButton = page.getByRole('button', { name: 'Activity Logs' });
    this.heading = page.getByRole('heading', { name: 'Activity Logs' });
    this.filterButton = page.getByRole('button', { name: 'Filter' });

    this.dateInput = page.locator('#date');
    this.userSelect = page.locator('#userId');
    this.facilitySelect = page.locator('#facilityName');

    this.applyButton = page.getByRole('button', { name: 'Apply' });
    this.clearButton = page.getByRole('button', { name: 'Clear' });
    this.searchInput = page.getByRole('textbox', { name: 'Search description...' });
  }

  async openFromSidebar(): Promise<void> {
    await this.activityLogsNavButton.click();
  }

  async openFilter(): Promise<void> {
    await this.filterButton.click();
  }

  async applyFilter(filter: ActivityLogFilter): Promise<void> {
    await this.openFilter();
    await this.dateInput.fill(filter.date);
    await this.userSelect.selectOption(filter.userId);
    await this.facilitySelect.selectOption(filter.facilityName);
    await this.applyButton.click();
  }

  async clearFilter(): Promise<void> {
    await this.clearButton.click();
  }

  async search(term: string): Promise<void> {
    await this.searchInput.fill(term);
  }

  async viewFirstLog(): Promise<void> {
    await this.page.getByRole('button', { name: 'View' }).first().click();
  }

  /** The 'View log' dialog heading. */
  get viewLogHeading(): Locator {
    return this.page.getByRole('heading', { name: 'View log' });
  }

  async closeLogDialog(): Promise<void> {
    await this.page.getByRole('button', { name: 'Cancel' }).click();
  }
}
