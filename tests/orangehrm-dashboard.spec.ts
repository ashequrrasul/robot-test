import { expect, test } from '@playwright/test';

const username = process.env.ORANGEHRM_USERNAME ?? 'Admin';
const password = process.env.ORANGEHRM_PASSWORD ?? 'admin123';

test.describe('OrangeHRM dashboard', () => {
  test('logs in and verifies the dashboard widgets are visible', async ({ page }) => {
    await test.step('Open the login page', async () => {
      await page.goto('/web/index.php/auth/login');
      await expect(page.getByRole('heading', { name: /login/i })).toBeVisible();
    });

    await test.step('Sign in with valid credentials', async () => {
      await page.getByPlaceholder('Username').fill(username);
      await page.getByPlaceholder('Password').fill(password);
      await page.getByRole('button', { name: /login/i }).click();
    });

    await test.step('Confirm the dashboard loaded', async () => {
      await expect(page).toHaveURL(/\/web\/index\.php\/dashboard\/index/);
      await expect(page.getByRole('heading', { name: /dashboard/i })).toBeVisible();
    });

    await test.step('Verify primary dashboard content', async () => {
      const dashboard = page.locator('.oxd-layout-context');

      await expect(dashboard.getByText(/time at work/i)).toBeVisible();
      await expect(dashboard.getByText(/my actions/i)).toBeVisible();
      await expect(dashboard.getByText(/quick launch/i)).toBeVisible();
      await expect(dashboard.getByText(/employees on leave today/i)).toBeVisible();
    });

    await test.step('Verify app navigation is available', async () => {
      const navigation = page.getByRole('navigation');

      await expect(navigation.getByRole('link', { name: /admin/i })).toBeVisible();
      await expect(navigation.getByRole('link', { name: /pim/i })).toBeVisible();
      await expect(navigation.getByRole('link', { name: /leave/i })).toBeVisible();
    });
  });
});
