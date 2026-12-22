import { test, expect } from '@playwright/test';

test('first', () => {
  expect(1).toBe(1);
});

test.skip('second', () => {
  expect(2).toBe(2);
});
