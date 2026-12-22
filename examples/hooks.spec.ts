import { test } from '@playwright/test';

test.beforeAll(() => console.log('beforeAll'));
test.afterAll(() => console.log('afterAll'));

test.beforeEach(() => console.log('  beforeEach: file'));
test.afterEach(() => console.log('  afterEach: file'));

test.describe('Cart', () => {
  test.beforeEach(() => console.log('  beforeEach: Cart'));
  test.afterEach(() => console.log('  afterEach: Cart'));

  test('add', () => console.log('    TEST add'));
  test('remove', () => console.log('    TEST remove'));
});
