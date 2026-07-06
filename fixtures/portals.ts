import { test as base } from '@playwright/test';
import { loginToPortal } from '../helpers/auth';

type PortalFixtures = {
  loggedInCustomerPage: void;
  loggedInPartnerPage: void;
};

export const test = base.extend<PortalFixtures>({
  loggedInCustomerPage: async ({ page }, use) => {
    await loginToPortal(page, 'customer');
    await use();
  },
  loggedInPartnerPage: async ({ page }, use) => {
    await loginToPortal(page, 'partner');
    await use();
  }
});

export { expect } from '@playwright/test';
