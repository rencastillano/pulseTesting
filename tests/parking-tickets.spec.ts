import { test, expect } from '../fixtures/test';
import { TEST_DATA } from '../data/testData';

test.describe('Parking Tickets', () => {
  test.beforeEach(async ({ adminSession, parkingTicketsPage }) => {
    await parkingTicketsPage.openFromSidebar();
  });

  test('shows the Parking Tickets page', async ({ parkingTicketsPage }) => {
    await expect(parkingTicketsPage.heading).toBeVisible();
  });

  test('Search ticket', async ({ parkingTicketsPage }) => {
    const { plateNumber } = TEST_DATA.parkingTicket;

    await parkingTicketsPage.search(plateNumber);
    await expect(parkingTicketsPage.ticketRows(plateNumber).first()).toBeVisible();
  });
});
