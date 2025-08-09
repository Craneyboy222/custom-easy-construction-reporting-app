import { test, expect } from '@playwright/test';

const userData = { name: 'Test User', email: 'testuser@example.com', password: 'password123' };

test.describe('User Management End-to-End Tests', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/login');
    await page.fill('#email', userData.email);
    await page.fill('#password', userData.password);
    await page.click('button[type="submit"]');
  });

  test('User can view their profile', async ({ page }) => {
    await page.goto('/profile');
    const name = await page.textContent('#name');
    const email = await page.textContent('#email');
    expect(name).toBe(userData.name);
    expect(email).toBe(userData.email);
  });

  test('User can update their profile', async ({ page }) => {
    await page.goto('/profile');
    await page.fill('#name', 'Updated User');
    await page.click('button[type="submit"]');
    const name = await page.textContent('#name');
    expect(name).toBe('Updated User');
  });
});