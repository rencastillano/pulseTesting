import { test, expect } from '../fixtures/test';
import { TEST_DATA } from '../data/testData';

test.describe('Settings', () => {
  test.beforeEach(async ({ adminSession, settingsPage }) => {
    await settingsPage.openFromSidebar();
  });

  test('creates a setting', async ({ settingsPage }) => {
    const { key } = TEST_DATA.setting;

    await settingsPage.addSetting(TEST_DATA.setting);

    // The original spec had no assertion after 'Add' — worth adding one,
    // otherwise this test passes even when nothing is saved.
    await expect(settingsPage.page.getByText(key, { exact: true })).toBeVisible();
  });
});
