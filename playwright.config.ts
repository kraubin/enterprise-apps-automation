import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';

dotenv.config();

export default defineConfig({
  testDir: './src/tests',

  fullyParallel: true,

  forbidOnly: !!process.env.CI,

  retries: process.env.CI ? 2 : 0,

  workers: process.env.CI ? 1 : undefined,

  // Global timeout for each test
  timeout: 60 * 1000,

  // Reporters
  reporter: [
    ['list'],
    ['html'],
    ['allure-playwright'],
  ],

  // Shared settings
  use: {
    actionTimeout: 15 * 1000,

    navigationTimeout: 30 * 1000,

    screenshot: 'only-on-failure',

    trace: 'retain-on-failure',

    video: 'retain-on-failure',
  },

//   
projects: [
  {
    name: 'ui',
    testMatch: /ui\/.*\.spec\.ts/,
    use: {
      ...devices['Desktop Chrome'],
      storageState: 'playwright/.auth/user.json',
    },
  },

  {
    name: 'api',
    testMatch: /api\/.*\.spec\.ts/,
    use: {
      ...devices['Desktop Chrome'],
    },
  },
]
  // webServer: {
  //   command: 'npm run start',
  //   url: 'http://localhost:3000',
  //   reuseExistingServer: !process.env.CI,
  // },
});