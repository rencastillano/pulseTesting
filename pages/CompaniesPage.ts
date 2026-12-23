import { type Locator, type Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class CompaniesPage extends BasePage {
  readonly companiesNavButton: Locator;
  readonly addCompanyButton: Locator;
  readonly companyNameInput: Locator;
  readonly createButton: Locator;
  readonly updateButton: Locator;

  // '.', 'Active' and 'Configure' come from the original spec as written.
  // These are brittle: see the note in data/testData.ts about DB ids, and
  // the README about giving these elements data-testid attributes.
  readonly statusMenuButton: Locator;
  readonly activeStatus: Locator;

  constructor(page: Page) {
    super(page);

    this.companiesNavButton = page.getByRole('button', { name: 'Companies' });
    this.addCompanyButton = page.getByRole('button', { name: 'Add Company' });
    this.companyNameInput = page.getByRole('textbox', { name: 'Enter company name' });
    this.createButton = page.getByRole('button', { name: 'Create' });
    this.updateButton = page.getByRole('button', { name: 'Update' });

    this.statusMenuButton = page.getByRole('button', { name: '.' });
    this.activeStatus = page.getByText('Active').first();
  }

  async openFromSidebar(): Promise<void> {
    await this.companiesNavButton.click();
  }

  /** The row/tile for a company, matched by its visible name. */
  companyRow(name: string): Locator {
    return this.page.getByRole('button', { name });
  }

  async addCompany(name: string): Promise<void> {
    await this.addCompanyButton.click();
    await this.companyNameInput.fill(name);
    await this.createButton.click();
  }

  /** @param index zero-based row index, defaults to the first company */
  async configureCompany(index = 0): Promise<void> {
    await this.page.getByRole('button', { name: 'Configure' }).nth(index).click();
  }

  async openStatusMenu(): Promise<void> {
    await this.statusMenuButton.click();
  }

  async saveConfiguration(): Promise<void> {
    await this.updateButton.click();
  }
}
