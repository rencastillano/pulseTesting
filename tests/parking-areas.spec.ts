import { test, expect } from '../fixtures/test';
import { TEST_DATA } from '../data/testData';

test.describe('Parking Areas', () => {
  test.beforeEach(async ({ adminSession, parkingAreasPage }) => {
    await parkingAreasPage.openFromSidebar();
  });

  test('shows the Parking Areas Management page', async ({ parkingAreasPage }) => {
    await expect(parkingAreasPage.heading).toBeVisible();
  });

  test('creates a parking area with a grace period', async ({ parkingAreasPage }) => {
    const { name } = TEST_DATA.parkingArea;

    await parkingAreasPage.addParkingArea(TEST_DATA.parkingArea);
    await expect(parkingAreasPage.parkingAreaTile(name)).toBeVisible();
  });
});
