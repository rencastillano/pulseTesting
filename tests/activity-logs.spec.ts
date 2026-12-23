import { test, expect } from '../fixtures/test';
import { TEST_DATA } from '../data/testData';

test.describe('Activity Logs', () => {
  test.beforeEach(async ({ adminSession, activityLogsPage }) => {
    await activityLogsPage.openFromSidebar();
  });

  test('shows the Activity Logs page', async ({ activityLogsPage }) => {
    await expect(activityLogsPage.heading).toBeVisible();
  });

  test('Activity logs test', async ({ activityLogsPage }) => {
    const { date, userId, facilityName, searchTerm } = TEST_DATA.activityLog;

    await activityLogsPage.applyFilter({ date, userId, facilityName, searchTerm });
    await activityLogsPage.clearFilter();

    await activityLogsPage.search(searchTerm);
    await activityLogsPage.viewFirstLog();
    await expect(activityLogsPage.viewLogHeading).toBeVisible();

    await activityLogsPage.closeLogDialog();
    await expect(activityLogsPage.viewLogHeading).toBeHidden();
  });
});
