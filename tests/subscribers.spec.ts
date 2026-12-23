import { test, expect } from '../fixtures/test';
import { TEST_DATA } from '../data/testData';

test.describe('Manage Parking Subscription', () => {
  test.beforeEach(async ({ adminSession, subscribersPage }) => {
    await subscribersPage.openFromSidebar();
  });

  test('shows the Subscribers page', async ({ subscribersPage }) => {
    await expect(subscribersPage.heading).toBeVisible();
  });

  test('Whitelisting test', async ({ subscribersPage }) => {
    const { name, searchTerm } = TEST_DATA.subscriber;

    await subscribersPage.search(searchTerm);
    await expect(subscribersPage.subscriberHeading(name)).toBeVisible();

    await subscribersPage.manageSubscriber();
    await expect(subscribersPage.subscriberInfoHeading).toBeVisible();

    await subscribersPage.backToSubscribers();

    await subscribersPage.openAuditLog();
    await expect(subscribersPage.logsHeading).toBeVisible();

    await subscribersPage.search(searchTerm);
    await expect(subscribersPage.subscriberHeading(name).first()).toBeVisible();
  });
});
