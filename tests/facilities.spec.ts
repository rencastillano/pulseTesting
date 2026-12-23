import { test, expect } from '../fixtures/test';
import { TEST_DATA } from '../data/testData';

test.describe('Facilities', () => {
  test.beforeEach(async ({ adminSession, facilitiesPage }) => {
    await facilitiesPage.openFromSidebar();
  });

  test('shows the Facilities Management page', async ({ facilitiesPage }) => {
    await expect(facilitiesPage.heading).toBeVisible();
  });

  test('creates a facility and saves its configuration', async ({ facilitiesPage }) => {
    const { name } = TEST_DATA.facility;

    await facilitiesPage.addFacility(TEST_DATA.facility);
    await expect(facilitiesPage.facilityTile(name)).toBeVisible();

    await facilitiesPage.configureFirstFacility();
    await facilitiesPage.openStatusMenu();
    await expect(facilitiesPage.statusMenuButton).toBeEnabled();

    await facilitiesPage.saveConfiguration();
    await expect(facilitiesPage.facilityTile(name)).toBeVisible();
  });
});
