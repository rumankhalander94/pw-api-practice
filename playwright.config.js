// @ts-check
const path = require('path');
const dotenv = require('dotenv');
const { defineConfig } = require('@playwright/test');

const TEST_ENV = process.env.TEST_ENV || 'demo';
dotenv.config({ path: path.resolve(__dirname, `.env.${TEST_ENV}`) });
dotenv.config(); // fallback to .env; dotenv does not override values already set

module.exports = defineConfig({
  testDir: './tests',
  timeout: 30_000,
  expect: { timeout: 5_000 },
  fullyParallel: true,
  retries: process.env.CI ? 1 : 0,
reporter: [
  ['list'],
  ['html', { open: 'never' }],
  ['junit', { outputFile: 'results/junit.xml' }],
],
  use: {
    baseURL: process.env.BASE_URL || 'https://restful-booker.herokuapp.com',
    extraHTTPHeaders: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
    },
  },
});