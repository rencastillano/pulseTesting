import { type Locator, type Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class SubscribersPage extends BasePage {
  readonly subscriptionNavButton: Locator;
  readonly subscriberTab: Locator;
  readonly heading: Locator;
  readonly searchInput: Locator;
  readonly manageButton: Locator;
  readonly auditLogButton: Locator;
  readonly backButton: Locator;

  constructor(page: Page) {
    super(page);

    this.subscriptionNavButton = page.getByRole('button', { name: 'Manage Parking Subscription' });
    this.subscriberTab = page.getByRole('button', { name: 'Subscriber' });
    this.heading = page.getByRole('heading', { name: 'Subscribers', exact: true });
    this.searchInput = page.getByRole('textbox', { name: 'Search by name or plate number' });
    this.manageButton = page.getByRole('button', { name: 'Manage', exact: true });
    this.auditLogButton = page.getByRole('button', { name: 'Audit Log' });
    this.backButton = page.getByRole('button', { name: 'Back to Subscribers' });
  }

  async openFromSidebar(): Promise<void> {
    await this.subscriptionNavButton.click();
    await this.subscriberTab.click();
  }

  subscriberHeading(name: string): Locator {
    return this.page.getByRole('heading', { name });
  }

  async search(term: string): Promise<void> {
    await this.searchInput.fill(term);
  }

  async manageSubscriber(): Promise<void> {
    await this.manageButton.click();
  }

  /** The 'Subscriber Information' panel heading. */
  get subscriberInfoHeading(): Locator {
    return this.page.getByRole('heading', { name: 'Subscriber Information' });
  }

  async backToSubscribers(): Promise<void> {
    await this.backButton.click();
  }

  async openAuditLog(): Promise<void> {
    await this.auditLogButton.click();
  }

  /** The 'Logs' heading on the audit log view. */
  get logsHeading(): Locator {
    return this.page.getByRole('heading', { name: 'Logs', exact: true });
  }
}
