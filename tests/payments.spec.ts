import { test, expect } from '../fixtures/test';
import { TEST_DATA } from '../data/testData';

test.describe('Payments', () => {
  test.beforeEach(async ({ adminSession, paymentsPage }) => {
    await paymentsPage.openFromSidebar();
  });

  test('shows the Payments page', async ({ paymentsPage }) => {
    await expect(paymentsPage.heading).toBeVisible();
  });

  test('Search payment', async ({ paymentsPage }) => {
    const { reference } = TEST_DATA.payment;

    await paymentsPage.search(reference);
    await expect(paymentsPage.paymentRows(reference).first()).toBeVisible();
  });
});
