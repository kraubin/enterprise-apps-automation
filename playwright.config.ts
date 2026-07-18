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
        ['html']
    ],

    // Shared settings
    use: {

        // Maximum time for each Playwright action
        actionTimeout: 15 * 1000,

        // Maximum time for page navigation
        navigationTimeout: 30 * 1000,

        // Capture artifacts only when tests fail
        screenshot: 'only-on-failure',

        trace: 'retain-on-failure',

        video: 'retain-on-failure',
    },

    projects: [
    {
        name: 'setup',
        testMatch: /.*\.setup\.ts/,
    },

    {
        name: 'ui',
        dependencies: ['setup'],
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
        // Uncomment when Cross Browser Testing is required

        // {
        //     name: 'firefox',
        //     use: {
        //         ...devices['Desktop Firefox'],
        //     },
        // },

        // {
        //     name: 'webkit',
        //     use: {
        //         ...devices['Desktop Safari'],
        //     },
        // },
    ],

    // webServer: {
    //     command: 'npm run start',
    //     url: 'http://localhost:3000',
    //     reuseExistingServer: !process.env.CI,
    // },

});