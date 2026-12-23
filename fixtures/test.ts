import { test as base, type Page } from '@playwright/test';

import { LoginPage } from '../pages/LoginPage';
import { DashboardPage } from '../pages/DashboardPage';
import { ReportsPage } from '../pages/ReportsPage';
import { CompaniesPage } from '../pages/CompaniesPage';
import { FacilitiesPage } from '../pages/FacilitiesPage';
import { ParkingAreasPage } from '../pages/ParkingAreaPage'
import { SettingsPage } from '../pages/SettingsPage';
import { ParkingSystemsPage } from '../pages/ParkingSystemsPage';
import { ParkingTicketsPage } from '../pages/ParkingTicketsPage'
import { PaymentsPage } from '../pages/PaymentsPage';
import { ActivityLogsPage } from '../pages/ActivityLogsPage';
import { SubscribersPage } from '../pages/SubscribersPage';
import { UsersPage } from '../pages/UsersPage';

import { ADMIN } from '../data/credentials';

/**
 * The fixture contract.
 *
 * Declaring this is the point of doing POM in TypeScript: without it
 * `test.extend` widens every fixture to `any`, so `{ loginPage }` in a
 * spec loses autocomplete and a typo in a page-object method name
 * compiles silently. With it, the compiler catches those at build time.
 */
export type PageFixtures = {
  loginPage: LoginPage;
  dashboardPage: DashboardPage;
  reportsPage: ReportsPage;
  companiesPage: CompaniesPage;
  facilitiesPage: FacilitiesPage;
  parkingAreasPage: ParkingAreasPage;
  settingsPage: SettingsPage;
  parkingSystemsPage: ParkingSystemsPage;
  parkingTicketsPage: ParkingTicketsPage;
  paymentsPage: PaymentsPage;
  activityLogsPage: ActivityLogsPage;
  subscribersPage: SubscribersPage;
  usersPage: UsersPage;

};

export type AuthFixtures = {
  /** An already-authenticated session. */
  adminSession: Page;
};

export const test = base.extend<PageFixtures & AuthFixtures>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  dashboardPage: async ({ page }, use) => {
    await use(new DashboardPage(page));
  },
  reportsPage: async ({ page }, use) => {
    await use(new ReportsPage(page));
  },
  companiesPage: async ({ page }, use) => {
    await use(new CompaniesPage(page));
  },
  facilitiesPage: async ({ page }, use) => {
    await use(new FacilitiesPage(page));
  },
  parkingAreasPage: async ({ page }, use) => {
    await use(new ParkingAreasPage(page));
  },
  settingsPage: async ({ page }, use) => {
    await use(new SettingsPage(page));
  },
    parkingSystemsPage: async ({ page }, use) => {
    await use(new ParkingSystemsPage(page));
  },
  parkingTicketsPage: async ({ page }, use) => {
    await use(new ParkingTicketsPage(page));
  },
  paymentsPage: async ({ page }, use) => {
    await use(new PaymentsPage(page));
  },
  activityLogsPage: async ({ page }, use) => {
    await use(new ActivityLogsPage(page));
  },
  subscribersPage: async ({ page }, use) => {
    await use(new SubscribersPage(page));
  },
  usersPage: async ({ page }, use) => {
    await use(new UsersPage(page));
  },


  /**
   * Per-test isolation means each test gets a fresh context, so every spec
   * needing a session starts here. For a real suite, move this to a global
   * setup that saves storageState once, and open the context with it:
   *   await use(await browser.newContext({ storageState: 'auth.json' }));
   * That turns N logins per run into one.
   */
  adminSession: async ({ page, loginPage, dashboardPage }, use) => {
    await loginPage.loginAs(ADMIN.email, ADMIN.password);
    await dashboardPage.expectLoaded();
    await use(page);
  },
});

export { expect } from '@playwright/test';
