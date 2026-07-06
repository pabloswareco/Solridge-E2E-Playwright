import { expect, test } from '@playwright/test';
import { loginToPortal } from '../../helpers/auth';
import { hasAllEnv } from '../../helpers/env';

test.describe('partner-portal auth smoke', () => {
  test.skip(
    !hasAllEnv(['PARTNER_PORTAL_USERNAME', 'PARTNER_PORTAL_PASSWORD']),
    'Set PARTNER_PORTAL_USERNAME and PARTNER_PORTAL_PASSWORD to run partner auth smoke.'
  );

  test('QA-SMOKE-PARTNER: authenticated partner lands on dashboard area', async ({ page }) => {
    await loginToPortal(page, 'partner');

    await expect(
      page.getByRole('heading', { name: /dashboard|account|overview/i }).first()
    ).toBeVisible();
  });
});
