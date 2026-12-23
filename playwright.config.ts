
import { defineConfig, devices } from '@playwright/test';
import 'dotenv/config';

export default defineConfig({

  testDir: './tests',

  fullyParallel: false,

  forbidOnly: !!process.env.CI,

  retries: process.env.CI ? 1 : 1,

  workers: 1,//workers: process.env.CI ? 1 : 4,

  timeout: process.env.CI ? 60_000 : 30_000,

  expect: {
    timeout: process.env.CI ? 10_000 : 5_000,
  },

 reporter: [
    ['list'],
    ['html', { open: 'never' }],
    ['allure-playwright']
],

  use: {
    baseURL: process.env.BASE_URL ?? 'https://automationexercise.com',
    headless: true,
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    actionTimeout: process.env.CI ? 30_000 : 15_000,
    navigationTimeout: process.env.CI ? 45_000 : 30_000,
  },

  projects: [

    // UI authentication setup
    {
      name: 'setup',
      testMatch: '**/auth.setup.ts',
    },

    // Chrome UI tests
    {
      name: 'UI Tests',
      testMatch: '**/UI Tests/**/*.spec.ts',
      use: {
        ...devices['Desktop Chrome'],
        storageState: '.auth/user.json',
        ignoreHTTPSErrors: true,
        permissions: ['geolocation'],
        video: 'on-first-retry',
      },
      dependencies: ['setup'],
    },

    // Independent API tests
    {
      name: 'API Tests',
      testMatch: '**/APItesting/**/*.spec.ts',
    },

   //Firefox UI tests
   {
     name: 'firefox',
   testMatch: '**/UI Tests/**/*.spec.ts',
   use: {
    ...devices['Desktop Firefox'],
   storageState: '.auth/user.json',
   ignoreHTTPSErrors: true,
  },
   dependencies: ['setup'],
   },


  // {
  //   name: 'webkit',
  //   testMatch: '**/UI Tests/**/*.spec.ts',
  //  use: {
  //     ...devices['Desktop Safari'],
  //    storageState: '.auth/user.json',
  //   },
  //    dependencies: ['setup'],
  //  },

  //   // Mobile UI tests
  //   {
  //     name: 'mobile',
  //     testMatch: '**/UI Tests/**/*.spec.ts',
  //     use: {
  //       ...devices['iPhone 12 Pro Max'],
  //       storageState: '.auth/user.json',
  //     },
  //     dependencies: ['setup'],
  //   },

   ],

});
