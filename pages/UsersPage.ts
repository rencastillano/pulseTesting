import { type Locator, type Page } from '@playwright/test';
import { BasePage } from './BasePage';
import type { UserEditInput } from '../data/testData';

export class UsersPage extends BasePage {
  readonly usersNavButton: Locator;
  readonly heading: Locator;
  readonly searchInput: Locator;
  readonly viewButton: Locator;
  readonly editUserButton: Locator;
  readonly appSupportButton: Locator;
  readonly companySelect: Locator;
  readonly parkingSystemSelect: Locator;
  readonly updateButton: Locator;
  readonly backButton: Locator;

  constructor(page: Page) {
    super(page);

    this.usersNavButton = page.getByRole('button', { name: 'Users' });
    this.heading = page.getByRole('heading', { name: 'Users Management' });
    this.searchInput = page.getByRole('textbox', { name: 'Search Users...' });
    this.viewButton = page.getByRole('button', { name: 'View', exact: true });
    this.editUserButton = page.getByRole('button', { name: 'Edit User' });
    this.appSupportButton = page.getByRole('button', { name: 'App support' });

    this.companySelect = page.locator('select[name="companyId"]');
    this.parkingSystemSelect = page.locator('select[name="parkingSystemId"]');

    this.updateButton = page.getByRole('button', { name: 'Update' });
    this.backButton = page.getByRole('button', { name: 'Back to Users' });
  }

  async openFromSidebar(): Promise<void> {
    await this.usersNavButton.click();
  }

  userHeading(name: string): Locator {
    return this.page.getByRole('heading', { name });
  }

  async search(term: string): Promise<void> {
    await this.searchInput.fill(term);
  }

  async viewUser(): Promise<void> {
    await this.viewButton.click();
  }

  /** The 'Basic Information' panel heading. */
  get basicInfoHeading(): Locator {
    return this.page.getByRole('heading', { name: 'Basic Information' });
  }

  async editUser(): Promise<void> {
    await this.editUserButton.click();
  }

  async selectSupport(roles: UserEditInput): Promise<void> {
    await this.appSupportButton.click();
    await this.companySelect.selectOption(roles.companyId);
    await this.parkingSystemSelect.selectOption(roles.parkingSystemId);
  }

  async saveUser(): Promise<void> {
    await this.updateButton.click();
  }

  async backToUsers(): Promise<void> {
    await this.backButton.click();
  }
}
