import { test, expect } from '@playwright/test';

test.describe('End-to-End Tests', () => {
  test('User can create a project and add a report', async ({ page }) => {
    await page.goto('http://localhost:3000');
    await page.click('text=Login');
    await page.fill('input[name="email"]', 'test@example.com');
    await page.fill('input[name="password"]', 'password123');
    await page.click('text=Submit');

    await page.click('text=Create Project');
    await page.fill('input[name="project_name"]', 'New Project');
    await page.click('text=Save');

    await page.click('text=Add Report');
    await page.fill('textarea[name="report_content"]', 'This is a test report.');
    await page.click('text=Submit');

    const reportContent = await page.textContent('text=This is a test report.');
    expect(reportContent).toBeTruthy();
  });
});