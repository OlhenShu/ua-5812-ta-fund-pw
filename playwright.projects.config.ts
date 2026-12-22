import { defineConfig, devices } from '@playwright/test';

const chrome = devices['Desktop Chrome'];

export default defineConfig({
  testDir: './tests',
  projects: [
    { name: 'smoke', grep: /@smoke/, use: { ...chrome } },
    { name: 'regression', grep: /@regression/, use: { ...chrome } },
  ],
});
