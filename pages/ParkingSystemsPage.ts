import { type Locator, type Page } from '@playwright/test';
import { BasePage } from './BasePage';
import type { ParkingSystemInput } from '../data/testData';

export class ParkingSystemsPage extends BasePage {
  readonly parkingSystemsNavButton: Locator;
  readonly heading: Locator;
  readonly addParkingSystemButton: Locator;
  readonly nameInput: Locator;
  readonly codeInput: Locator;
  readonly searchInput: Locator;
  readonly createButton: Locator;
  readonly generateNewTokenButton: Locator;
  readonly generateButton: Locator;
  readonly doneButton: Locator;
  readonly backButton: Locator;
  readonly deleteButton: Locator;

  constructor(page: Page) {
    super(page);

    this.parkingSystemsNavButton = page.getByRole('button', { name: 'Parking Systems' });
    this.heading = page.getByRole('heading', { name: 'Parking Systems Management' });
    this.addParkingSystemButton = page.getByRole('button', { name: 'Add Parking System' });
    this.nameInput = page.getByRole('textbox', { name: 'Enter parking system name' });
    this.codeInput = page.getByRole('textbox', { name: 'Enter parking system code' });
    this.searchInput = page.getByRole('textbox', { name: 'Search Parking Systems...' });
    this.createButton = page.getByRole('button', { name: 'Create' });

    this.generateNewTokenButton = page.getByRole('button', { name: 'Generate New Token' });
    this.generateButton = page.getByRole('button', { name: 'Generate', exact: true });
    this.doneButton = page.getByRole('button', { name: 'Done' });
    this.backButton = page.getByRole('button', { name: 'Back to Parking System' });
    this.deleteButton = page.getByRole('button', { name: 'Delete' });
  }

  async openFromSidebar(): Promise<void> {
    await this.parkingSystemsNavButton.click();
  }

  /** The card heading for a system, matched by its visible name. */
  systemHeading(name: string): Locator {
    return this.page.getByRole('heading', { name });
  }

  /** The token label field uses a bare id, with no accessible name. */
  get tokenLabelInput(): Locator {
    return this.page.locator('#label');
  }

  async addParkingSystem({ name, code }: ParkingSystemInput): Promise<void> {
    await this.addParkingSystemButton.click();
    await this.nameInput.fill(name);
    await this.codeInput.fill(code);
    await this.createButton.click();
  }

  async search(term: string): Promise<void> {
    await this.searchInput.fill(term);
  }

  async configureFirstSystem(): Promise<void> {
    await this.page.getByRole('button', { name: 'Configure' }).first().click();
  }

  async generateToken(label: string): Promise<void> {
    await this.generateNewTokenButton.click();
    await this.tokenLabelInput.fill(label);
    await this.generateButton.click();
    await this.doneButton.click();
  }

  async backToList(): Promise<void> {
    await this.backButton.click();
  }

  async deleteSystem(): Promise<void> {
    await this.deleteButton.click();
  }
}
