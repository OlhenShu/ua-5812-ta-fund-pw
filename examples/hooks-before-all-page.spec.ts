import { test } from '@playwright/test';

test.beforeAll(async ({ page }) => {
  await page.goto('/');
});

test('opens the page too late', async ({ page }) => {
  await page.goto('/');
});
