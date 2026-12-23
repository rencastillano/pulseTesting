import { test, expect } from '../fixtures/test';
import { ADMIN, INVALID_ADMIN } from '../data/credentials';

test.describe('Login', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.open();
  });

  test('rejects invalid credentials', async ({ loginPage }) => {
    await loginPage.login(INVALID_ADMIN.email, INVALID_ADMIN.password);
    await expect(loginPage.errorMessage).toBeVisible();
  });

  test('signs in with valid credentials and shows the dashboard', async ({
    loginPage,
    dashboardPage,
  }) => {
    await loginPage.login(ADMIN.email, ADMIN.password);

    await expect(dashboardPage.heading).toBeVisible();
    await expect(dashboardPage.companyPerformanceHeading).toBeVisible();
  });

  test('signs out', async ({ loginPage, dashboardPage }) => {
    await loginPage.login(ADMIN.email, ADMIN.password);
    await expect(dashboardPage.heading).toBeVisible();

    await dashboardPage.logout();
    await expect(loginPage.signInButton).toBeVisible();
  });
});
