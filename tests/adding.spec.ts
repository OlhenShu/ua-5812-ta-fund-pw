import { test, expect } from '@playwright/test';

test.describe('Adding tasks', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://demo.playwright.dev/todomvc/');
  });

  test('one task', { tag: '@smoke' }, async ({ page }) => {
    const input = page.getByPlaceholder('What needs to be done?');
    await input.fill('Buy milk');
    await input.press('Enter');

    await expect(page.getByTestId('todo-title')).toHaveText('Buy milk');
  });

  test('two tasks', { 
    tag: ['@regression','@smoke','@critical']  
  }, async ({ page }) => {
    const input = page.getByPlaceholder('What needs to be done?');
    await input.fill('Buy milk');
    await input.press('Enter');
    await input.fill('Call mom');
    await input.press('Enter');

    await expect(page.getByTestId('todo-title')).toHaveCount(2);
  });

  test('input is cleared', { tag: '@regression' }, async ({ page }) => {
    const input = page.getByPlaceholder('What needs to be done?');
    await input.fill('Buy milk');
    await input.press('Enter');

    await expect(input).toBeEmpty();
  });
});
