import { test, expect } from '../fixtures/test';
import { TEST_DATA } from '../data/testData';

test.describe('Companies', () => {
  test.beforeEach(async ({ adminSession, companiesPage }) => {
    await companiesPage.openFromSidebar();
  });

  test('creates a company and activates it', async ({ companiesPage }) => {
    const { name } = TEST_DATA.company;

    await companiesPage.addCompany(name);
    await expect(companiesPage.companyRow(name)).toBeVisible();

    await companiesPage.configureCompany();
    await companiesPage.openStatusMenu();
    await companiesPage.saveConfiguration();

    await expect(companiesPage.activeStatus).toBeEnabled();
  });
});
