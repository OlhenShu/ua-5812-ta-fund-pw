import { test, expect } from '@playwright/test';

test.describe('Completing tasks', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://demo.playwright.dev/todomvc/');
    const input = page.getByPlaceholder('What needs to be done?');
    await input.fill('Buy milk');
    await input.press('Enter');
  });

  test('mark as done', { tag: '@smoke' }, async ({ page }) => {
    const checkbox = page.getByTestId('todo-item').getByRole('checkbox');
    await checkbox.check();

    await expect(checkbox).toBeChecked();
  });

  test('undo the mark', { tag: '@regression' }, async ({ page }) => {
    const checkbox = page.getByTestId('todo-item').getByRole('checkbox');
    await checkbox.check();
    await checkbox.uncheck();

    await expect(checkbox).not.toBeChecked();
  });
});
