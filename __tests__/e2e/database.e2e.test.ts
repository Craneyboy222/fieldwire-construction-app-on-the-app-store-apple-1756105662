import { test, expect } from '@playwright/test';
test.describe('Database End-to-End Tests', () => {
  test('User can create and view a project', async ({ page }) => {
    await page.goto('http://localhost:3000/login');
    await page.fill('#username', 'testuser');
    await page.fill('#password', 'password');
    await page.click('button[type="submit"]');
    await page.waitForSelector('#project-list');
    await page.click('#create-project-button');
    await page.fill('#project-name', 'E2E Project');
    await page.click('button[type="submit"]');
    await page.waitForSelector('text=E2E Project');
    expect(await page.textContent('h1')).toBe('E2E Project');
  });
});