import { test, expect } from '../fixtures/test';
import { TEST_DATA } from '../data/testData';

test.describe('Users', () => {
  test.beforeEach(async ({ adminSession, usersPage }) => {
    await usersPage.openFromSidebar();
  });

  test('shows the Users Management page', async ({ usersPage }) => {
    await expect(usersPage.heading).toBeVisible();
  });

  test('User management test', async ({ usersPage }) => {
    const { name, searchTerm, companyId, parkingSystemId } = TEST_DATA.user;

    await usersPage.search(searchTerm);
    await expect(usersPage.userHeading(name)).toBeVisible();

    await usersPage.viewUser();
    await expect(usersPage.basicInfoHeading).toBeVisible();

    await usersPage.editUser();
    await usersPage.selectSupport({ companyId, parkingSystemId });
    await usersPage.saveUser();

    await usersPage.backToUsers();
    await expect(usersPage.heading).toBeVisible();
  });
});
