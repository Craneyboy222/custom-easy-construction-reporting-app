import { test as base } from '@playwright/test';

export const test = base.extend({
  userSession: async ({ page }, use) => {
    await page.goto('/login');
    await page.fill('#email', 'testuser@example.com');
    await page.fill('#password', 'password123');
    await page.click('button[type="submit"]');
    await use(page);
  },
});

export const userData = {
  name: 'Test User',
  email: 'testuser@example.com',
  password: 'password123',
};