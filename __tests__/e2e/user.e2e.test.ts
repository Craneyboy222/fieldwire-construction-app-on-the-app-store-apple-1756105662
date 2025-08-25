import { test, expect } from '@playwright/test';

test.describe('User End-to-End Tests', () => {
  test('User can view profile', async ({ page }) => {
    await page.goto('/login');
    await page.fill('#email', 'testuser@example.com');
    await page.fill('#password', 'Password123!');
    await page.click('button[type="submit"]');
    await page.goto('/user/profile');
    await expect(page.locator('text=User Profile')).toBeVisible();
    await expect(page.locator('text=testuser@example.com')).toBeVisible();
  });

  test('User can update profile', async ({ page }) => {
    await page.goto('/login');
    await page.fill('#email', 'testuser@example.com');
    await page.fill('#password', 'Password123!');
    await page.click('button[type="submit"]');
    await page.goto('/user/profile');
    await page.fill('#name', 'Updated User');
    await page.click('button[type="submit"]');
    await expect(page.locator('text=Profile updated successfully')).toBeVisible();
  });
});