import { test, expect } from '@playwright/test';

test.describe('Authentication End-to-End Tests', () => {
  test('User can register', async ({ page }) => {
    await page.goto('/register');
    await page.fill('#email', 'testuser@example.com');
    await page.fill('#password', 'Password123!');
    await page.click('button[type="submit"]');
    await expect(page).toHaveURL('/projects');
    await expect(page.locator('text=Welcome, testuser')).toBeVisible();
  });

  test('User can login', async ({ page }) => {
    await page.goto('/login');
    await page.fill('#email', 'testuser@example.com');
    await page.fill('#password', 'Password123!');
    await page.click('button[type="submit"]');
    await expect(page).toHaveURL('/projects');
    await expect(page.locator('text=Welcome, testuser')).toBeVisible();
  });
});