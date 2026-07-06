import { expect, test } from '@playwright/test';
import { loginToPortal } from '../../helpers/auth';
import { hasAllEnv } from '../../helpers/env';

// MCP validation baseline: page-level foundation regression for customer account page.
test.describe('customer-portal MCP foundation page coverage', () => {
  test.skip(
    !hasAllEnv(['CUSTOMER_PORTAL_USERNAME', 'CUSTOMER_PORTAL_PASSWORD']),
    'Set CUSTOMER_PORTAL_USERNAME and CUSTOMER_PORTAL_PASSWORD to run this foundation regression.'
  );

  test('BUG-000: account page shell renders for authenticated customer', async ({ page }) => {
    await loginToPortal(page, 'customer');

    await expect(page).toHaveURL(/account|dashboard/i);
    await expect(page.locator('main, [role="main"]').first()).toBeVisible();
  });
});
