import { Page, expect } from '@playwright/test';
import { getOptionalEnv, getRequiredEnv } from './env';

type Portal = 'customer' | 'partner';

export async function loginToPortal(page: Page, portal: Portal): Promise<void> {
  const isCustomer = portal === 'customer';

  const loginPath = getOptionalEnv(
    isCustomer ? 'CUSTOMER_PORTAL_LOGIN_PATH' : 'PARTNER_PORTAL_LOGIN_PATH',
    '/login'
  );

  const dashboardPath = getOptionalEnv(
    isCustomer ? 'CUSTOMER_PORTAL_DASHBOARD_PATH' : 'PARTNER_PORTAL_DASHBOARD_PATH',
    isCustomer ? '/account' : '/dashboard'
  );

  const username = getRequiredEnv(
    isCustomer ? 'CUSTOMER_PORTAL_USERNAME' : 'PARTNER_PORTAL_USERNAME'
  );
  const password = getRequiredEnv(
    isCustomer ? 'CUSTOMER_PORTAL_PASSWORD' : 'PARTNER_PORTAL_PASSWORD'
  );

  await page.goto(loginPath, { waitUntil: 'domcontentloaded' });

  const emailInput = page
    .locator('input[type="email"], input[name="email"], input[name="username"]')
    .first();
  const passwordInput = page
    .locator('input[type="password"], input[name="password"]')
    .first();

  await expect(emailInput).toBeVisible();
  await expect(passwordInput).toBeVisible();

  await emailInput.fill(username);
  await passwordInput.fill(password);

  const submitButton = page
    .getByRole('button', { name: /sign in|log in|login|continue/i })
    .first();

  await submitButton.click();

  await expect(page).toHaveURL(new RegExp(`${escapeForRegExp(dashboardPath)}|dashboard|account`, 'i'));
}

function escapeForRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}
