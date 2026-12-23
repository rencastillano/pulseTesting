import { type Locator, type Page } from '@playwright/test';
import { BasePage } from './BasePage';
import type { FacilityInput } from '../data/testData';

export class FacilitiesPage extends BasePage {
  readonly facilitiesNavButton: Locator;
  readonly heading: Locator;
  readonly addFacilityButton: Locator;
  readonly facilityNameInput: Locator;
  readonly facilityLocationInput: Locator;
  readonly companySelect: Locator;
  readonly createButton: Locator;
  readonly updateButton: Locator;

  // 'Configure' and '.' are original-spec locators — see the note in
  // CompaniesPage and the README on data-testid attributes.
  readonly statusMenuButton: Locator;
  readonly firstConfigureButton: Locator;

  constructor(page: Page) {
    super(page);

    this.facilitiesNavButton = page.getByRole('button', { name: 'Facilities' });
    this.heading = page.getByRole('heading', { name: 'Facilities Management' });
    this.addFacilityButton = page.getByRole('button', { name: 'Add Facility' });
    this.facilityNameInput = page.getByRole('textbox', { name: 'Enter facility name' });
    this.facilityLocationInput = page.getByRole('textbox', { name: 'Enter facility location' });
    this.companySelect = page.locator('#companyId');
    this.createButton = page.getByRole('button', { name: 'Create' });
    this.updateButton = page.getByRole('button', { name: 'Update' });

    this.statusMenuButton = page.getByRole('button', { name: '.' });
    this.firstConfigureButton = page.getByRole('button', { name: 'Configure' }).first();
  }

  async openFromSidebar(): Promise<void> {
    await this.facilitiesNavButton.click();
  }

  /** The tile for a facility, matched by its visible name. */
  facilityTile(name: string): Locator {
    return this.page.getByRole('button', { name });
  }

  async addFacility(facility: FacilityInput): Promise<void> {
    await this.addFacilityButton.click();
    await this.facilityNameInput.fill(facility.name);
    await this.facilityLocationInput.fill(facility.location);
    await this.companySelect.selectOption(facility.companyId);
    await this.createButton.click();
  }

  async configureFirstFacility(): Promise<void> {
    await this.firstConfigureButton.click();
  }

  async openStatusMenu(): Promise<void> {
    await this.statusMenuButton.click();
  }

  async saveConfiguration(): Promise<void> {
    await this.updateButton.click();
  }
}
