import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './examples',
  fullyParallel: false,
  reporter: 'list',
});
