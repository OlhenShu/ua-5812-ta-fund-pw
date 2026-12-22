import { test, expect } from '@playwright/test';

test('regular test', () => {
  expect(2 + 2).toBe(4);
});

test.skip('not needed here', () => {
  expect(1).toBe(2);
});

test.fixme('broken, to be repaired', () => {
  expect(1).toBe(2);
});

test.fail('known bug: wrong discount', () => {
  expect(100 * 0.9).toBe(80);
});


