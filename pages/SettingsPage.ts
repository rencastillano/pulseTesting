import { type Locator, type Page } from '@playwright/test';
import { BasePage } from './BasePage';
import type { SettingInput } from '../data/testData';

export class SettingsPage extends BasePage {
  readonly settingsNavButton: Locator;
  readonly newSettingButton: Locator;
  readonly categorySelect: Locator;
  readonly keyInput: Locator;
  readonly valueInput: Locator;
  readonly descriptionInput: Locator;
  readonly addButton: Locator;

  constructor(page: Page) {
    super(page);

    this.settingsNavButton = page.getByRole('button', { name: 'Settings' });
    this.newSettingButton = page.getByRole('button', { name: 'New Setting' });
    this.categorySelect = page.locator('#category');
    this.keyInput = page.getByRole('textbox', { name: 'Enter key' });
    this.valueInput = page.getByRole('textbox', { name: 'Enter value' });
    this.descriptionInput = page.getByRole('textbox', { name: 'Enter description' });
    this.addButton = page.getByRole('button', { name: 'Add' });
  }

  async openFromSidebar(): Promise<void> {
    await this.settingsNavButton.click();
  }

  async addSetting(setting: SettingInput): Promise<void> {
    await this.newSettingButton.click();
    await this.categorySelect.selectOption(setting.category);
    await this.keyInput.fill(setting.key);
    await this.valueInput.fill(setting.value);
    await this.descriptionInput.fill(setting.description);
    await this.addButton.click();
  }
}
