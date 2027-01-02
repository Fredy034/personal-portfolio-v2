import process from 'node:process';
import { defineConfig, devices } from '@playwright/test';

const PORT = 4174;

// Each device uses one of the two languages, so both are covered without running everything twice.
export default defineConfig({
  testDir: 'tests',
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  reporter: process.env.CI ? [['github'], ['list']] : 'list',
  use: { baseURL: `http://localhost:${PORT}` },
  projects: [
    { name: 'desktop-es', use: { ...devices['Desktop Chrome'], locale: 'es-CO' } },
    { name: 'phone-en', use: { ...devices['Pixel 7'], locale: 'en-US' } },
  ],
  // Tests run against the production build.
  webServer: {
    command: `npm run build && npm run preview -- --port ${PORT} --strictPort`,
    port: PORT,
  },
});
