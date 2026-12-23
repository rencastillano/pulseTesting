import { test, expect } from '../fixtures/test';
import { TEST_DATA } from '../data/testData';

test.describe('Parking Systems', () => {
  test.beforeEach(async ({ adminSession, parkingSystemsPage }) => {
    await parkingSystemsPage.openFromSidebar();
  });

  test('shows the Parking Systems Management page', async ({ parkingSystemsPage }) => {
    await expect(parkingSystemsPage.heading).toBeVisible();
  });

  test('Create parking system', async ({ parkingSystemsPage }) => {
    const { name, code, tokenLabel } = TEST_DATA.parkingSystem;

    await parkingSystemsPage.addParkingSystem({ name, code });
    await parkingSystemsPage.search('Test');
    await expect(parkingSystemsPage.systemHeading(name)).toBeVisible();

    await parkingSystemsPage.configureFirstSystem();
    await parkingSystemsPage.generateToken(tokenLabel);
    await parkingSystemsPage.backToList();

    await parkingSystemsPage.deleteSystem();
  });
});
