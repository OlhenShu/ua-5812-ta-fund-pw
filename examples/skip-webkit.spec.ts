import { test } from '@playwright/test';

test('download report', async ({ page, browserName }) => {
  test.skip(browserName === 'webkit', 'Not supported in WebKit');
  await page.goto('https://demo.playwright.dev/todomvc/');
});
