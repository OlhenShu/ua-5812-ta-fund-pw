import { test, expect } from '@playwright/test';

test.describe('Filters', { tag: '@regression' }, () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://demo.playwright.dev/todomvc/');
    const input = page.getByPlaceholder('What needs to be done?');
    await input.fill('Buy milk');
    await input.press('Enter');
  });

  test('Active shows a new task', async ({ page }) => {
    await page.getByRole('link', { name: 'Active' }).click();

    await expect(page.getByTestId('todo-title')).toHaveCount(1);
  });

  test('Completed hides a new task', async ({ page }) => {
    await page.getByRole('link', { name: 'Completed' }).click();

    await expect(page.getByTestId('todo-title')).toHaveCount(0);
  });
});
