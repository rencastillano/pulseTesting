import { test, expect } from '../fixtures/test';

test.describe('Reports', () => {
  test.beforeEach(async ({ adminSession, reportsPage }) => {
    await reportsPage.openFromSidebar();
  });

  test('opens BIR Accredited Reports', async ({ reportsPage }) => {
    await reportsPage.openBirReports();
    await expect(reportsPage.headings.bir).toBeVisible();
  });

  test('carries the BIR selection into Free Parking Tickets', async ({ reportsPage }) => {
    await reportsPage.openBirReports();
    await expect(reportsPage.headings.bir).toBeVisible();

    await reportsPage.openFreeParkingTickets();
    await expect(reportsPage.subNav.freeParkingTickets).toBeVisible();
  });

  test('opens Parkmate Summary Reports', async ({ reportsPage }) => {
    await reportsPage.openParkmateSummary();
    await expect(reportsPage.headings.parkmateSummary).toBeVisible();
  });

  test('opens Manual Sync Reports', async ({ reportsPage }) => {
    await reportsPage.openManualSync();
    await expect(reportsPage.headings.manualSync).toBeVisible();
  });
});
