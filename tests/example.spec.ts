import { test, expect } from '@playwright/test';

test('adds a todo item', async ({ page }) => {
  await page.goto('https://demo.playwright.dev/todomvc');
  const newToDoItem = page.getByPlaceholder('What needs to be done?');
  await newToDoItem.fill('Buy milk');
  await newToDoItem.press('Enter');
   await expect(page.getByTestId('todo-title')).toHaveText('Buy milk');
});


