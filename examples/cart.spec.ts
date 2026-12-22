import { test, expect } from '@playwright/test';

let cart: string[] = [];

test('adds a book', () => {
  cart.push('book');
  expect(cart).toHaveLength(1);
});

test('has a book', () => {
  expect(cart).toHaveLength(1);
});
