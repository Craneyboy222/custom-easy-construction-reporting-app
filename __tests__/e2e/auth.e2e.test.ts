import { test, expect } from '@playwright/test';

test.describe('Authentication End-to-End Tests', () => {
  test('User can register', async ({ page }) => {
    await page.goto('/register');
    await page.fill('#name', 'Test User');
    await page.fill('#email', 'testuser@example.com');
    await page.fill('#password', 'password123');
    await page.click('button[type="submit"]');
    expect(await page.url()).toBe('/dashboard');
  });

  test('User can login', async ({ page }) => {
    await page.goto('/login');
    await page.fill('#email', 'testuser@example.com');
    await page.fill('#password', 'password123');
    await page.click('button[type="submit"]');
    expect(await page.url()).toBe('/dashboard');
  });

  test('User can logout', async ({ page }) => {
    await page.goto('/dashboard');
    await page.click('#logout');
    expect(await page.url()).toBe('/login');
  });
});