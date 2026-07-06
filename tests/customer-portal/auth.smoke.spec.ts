import { expect, test } from '@playwright/test';
import { loginToPortal } from '../../helpers/auth';
import { hasAllEnv } from '../../helpers/env';

test.describe('customer-portal auth smoke', () => {
  test.skip(
    !hasAllEnv(['CUSTOMER_PORTAL_USERNAME', 'CUSTOMER_PORTAL_PASSWORD']),
    'Set CUSTOMER_PORTAL_USERNAME and CUSTOMER_PORTAL_PASSWORD to run customer auth smoke.'
  );

  test('QA-SMOKE-CUSTOMER: authenticated customer lands on account area', async ({ page }) => {
    await loginToPortal(page, 'customer');

    await expect(
      page.getByRole('heading', { name: /account|dashboard|profile/i }).first()
    ).toBeVisible();
  });
});
