import { defineConfig } from '@playwright/test';
import dotenv from 'dotenv';

dotenv.config();

const customerPortalBaseUrl =
  process.env.CUSTOMER_PORTAL_BASE_URL ??
  'https://sol-customer-portal-staging-c3086d125828.herokuapp.com';
const partnerPortalBaseUrl =
  process.env.PARTNER_PORTAL_BASE_URL ??
  'https://staging-partner-portal-ca09395c3ca2.herokuapp.com';

export default defineConfig({
  timeout: 60_000,
  fullyParallel: false,
  retries: process.env.CI ? 2 : 0,
  reporter: [
    ['list'],
    ['html', { outputFolder: 'playwright-report', open: 'never' }]
  ],
  expect: {
    timeout: 10_000
  },
  use: {
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    headless: true
  },
  projects: [
    {
      name: 'customer-portal',
      testDir: './tests/customer-portal',
      use: {
        baseURL: customerPortalBaseUrl
      }
    },
    {
      name: 'partner-portal',
      testDir: './tests/partner-portal',
      use: {
        baseURL: partnerPortalBaseUrl
      }
    }
  ]
});
