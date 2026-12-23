import { type Locator, type Page } from '@playwright/test';
import { BasePage } from './BasePage';
import type { ParkingAreaInput } from '../data/testData';

export class ParkingAreasPage extends BasePage {
  readonly parkingAreasNavButton: Locator;
  readonly heading: Locator;
  readonly addParkingAreaButton: Locator;

  readonly companySelect: Locator;
  readonly parkingSystemSelect: Locator;
  readonly facilitySelect: Locator;

  readonly nameInput: Locator;
  readonly facilityCodeInput: Locator;
  readonly levelInput: Locator;

  readonly maxCarCapacityInput: Locator;
  readonly maxMotorcycleCapacityInput: Locator;
  readonly operationStartTimeInput: Locator;
  readonly operationEndTimeInput: Locator;
  readonly mallClassificationHoursInput: Locator;

  readonly gracePeriodToggle: Locator;
  readonly gracePeriodMessageInput: Locator;
  readonly createButton: Locator;

  constructor(page: Page) {
    super(page);

    this.parkingAreasNavButton = page.getByRole('button', { name: 'Parking Areas' });
    this.heading = page.getByRole('heading', { name: 'Parking Areas Management' });
    this.addParkingAreaButton = page.getByRole('button', { name: 'Add Parking Area' });

    this.companySelect = page.locator('#companyId');
    this.parkingSystemSelect = page.locator('#parkingSystemId');
    this.facilitySelect = page.locator('#facilityId');

    this.nameInput = page.getByRole('textbox', { name: 'Enter parking area name' });
    this.facilityCodeInput = page.getByRole('textbox', { name: 'Enter parking area facility' });
    this.levelInput = page.getByRole('textbox', { name: 'Enter parking area level' });

    this.maxCarCapacityInput = page.locator('#maxCarCapacity');
    this.maxMotorcycleCapacityInput = page.locator('#maxMotorcycleCapacity');
    this.operationStartTimeInput = page.locator('#operationStartTime');
    this.operationEndTimeInput = page.locator('#operationEndTime');
    this.mallClassificationHoursInput = page.locator('#mallClassificationHours');

    this.gracePeriodToggle = page.getByRole('button', { name: '.' });
    this.gracePeriodMessageInput = page.getByRole('textbox', { name: 'Enter message' });
    this.createButton = page.getByRole('button', { name: 'Create' });
  }

  async openFromSidebar(): Promise<void> {
    await this.parkingAreasNavButton.click();
  }

  /** The tile for a parking area, matched by its visible name. */
  parkingAreaTile(name: string): Locator {
    return this.page.getByRole('button', { name });
  }

  async addParkingArea(area: ParkingAreaInput): Promise<void> {
    await this.addParkingAreaButton.click();
    await this.companySelect.selectOption(area.companyId);
    await this.parkingSystemSelect.selectOption(area.parkingSystemId);
    await this.facilitySelect.selectOption(area.facilityId);
    await this.nameInput.fill(area.name);
    await this.facilityCodeInput.fill(area.facilityCode);
    await this.levelInput.fill(area.level);
    await this.maxCarCapacityInput.fill(area.maxCarCapacity);
    await this.maxMotorcycleCapacityInput.fill(area.maxMotorcycleCapacity);
    await this.operationStartTimeInput.fill(area.operationStartTime);
    await this.operationEndTimeInput.fill(area.operationEndTime);
    await this.mallClassificationHoursInput.fill(area.mallClassificationHours);

    if (area.gracePeriodMessage) {
      await this.enableGracePeriod(area.gracePeriodMessage);
    }

    await this.createButton.click();
  }

  async enableGracePeriod(message: string): Promise<void> {
    await this.gracePeriodToggle.click();
    await this.gracePeriodMessageInput.fill(message);
  }
}
