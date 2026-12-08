import { test, expect } from '@playwright/test';

test.describe('KYC Flow (Unauthenticated)', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
  });

  test('should redirect to login when accessing KYC without auth', async ({ page }) => {
    await page.goto('/console/settings/kyc');
    await expect(page).toHaveURL(/\/auth\/login/);
  });

  test('should show login page', async ({ page }) => {
    await page.goto('/auth/login');
    await expect(page.locator('text=Sign into Your Account')).toBeVisible();
  });
});

test.describe('Settings Navigation (Unauthenticated)', () => {
  test('should redirect to login for all settings pages', async ({ page }) => {
    const pages = [
      '/console/settings/kyc',
      '/console/settings/kyc/profile',
      '/console/settings/kyc/documents',
      '/console/settings/kyc/submit',
      '/console/settings/profile',
      '/console/settings/security',
    ];

    for (const path of pages) {
      await page.goto(path);
      await expect(page).toHaveURL(/\/auth\/login/);
    }
  });
});

test.describe('KYC Pages UI Structure (Requires Auth)', () => {
  // These tests require authentication - run manually or with test credentials
  test.skip('should display KYC overview page elements', async ({ page }) => {
    await page.goto('/console/settings/kyc');
    await page.waitForLoadState('networkidle');

    await expect(page.locator('text=Identity Verification')).toBeVisible();
    await expect(page.locator('text=Complete KYC verification')).toBeVisible();
  });

  test.skip('should show progress stepper', async ({ page }) => {
    await page.goto('/console/settings/kyc');
    await page.waitForLoadState('networkidle');

    await expect(page.locator('text=Verification Steps')).toBeVisible();
    await expect(page.locator('text=Profile')).toBeVisible();
    await expect(page.locator('text=Documents')).toBeVisible();
    await expect(page.locator('text=Submit')).toBeVisible();
    await expect(page.locator('text=Verified')).toBeVisible();
  });

  test.skip('should show KYC profile page elements', async ({ page }) => {
    await page.goto('/console/settings/kyc/profile');
    await page.waitForLoadState('networkidle');

    await expect(page.locator('text=Personal Information')).toBeVisible();
    await expect(page.locator('label:has-text("Full Legal Name")')).toBeVisible();
    await expect(page.locator('label:has-text("Gender")')).toBeVisible();
    await expect(page.locator('label:has-text("Date of Birth")')).toBeVisible();
    await expect(page.locator('label:has-text("Street Address")')).toBeVisible();
    await expect(page.locator('label:has-text("City")')).toBeVisible();
    await expect(page.locator('label:has-text("State / Province")')).toBeVisible();
    await expect(page.locator('label:has-text("Postal Code")')).toBeVisible();
    await expect(page.locator('label:has-text("Country")')).toBeVisible();
  });

  test.skip('should validate required fields on profile page', async ({ page }) => {
    await page.goto('/console/settings/kyc/profile');
    await page.waitForLoadState('networkidle');

    const saveButton = page.locator('button:has-text("Save & Continue")');
    await saveButton.click();

    await expect(page.locator('text=Legal name must be at least 2 characters')).toBeVisible();
  });

  test.skip('should show KYC documents page elements', async ({ page }) => {
    await page.goto('/console/settings/kyc/documents');
    await page.waitForLoadState('networkidle');

    await expect(page.locator('text=Upload Documents')).toBeVisible();
    await expect(page.locator('text=Front of ID')).toBeVisible();
    await expect(page.locator('text=Back of ID')).toBeVisible();
    await expect(page.locator('text=Selfie with ID')).toBeVisible();
    await expect(page.locator('text=Proof of Address')).toBeVisible();
    await expect(page.locator('text=Progress')).toBeVisible();
  });

  test.skip('should show KYC submit page elements', async ({ page }) => {
    await page.goto('/console/settings/kyc/submit');
    await page.waitForLoadState('networkidle');

    await expect(page.locator('text=Review & Submit')).toBeVisible();
    await expect(page.locator('text=Personal Information')).toBeVisible();
    await expect(page.locator('text=Uploaded Documents')).toBeVisible();
    await expect(page.locator('text=What Happens Next')).toBeVisible();
    await expect(page.locator('text=Our compliance team will review')).toBeVisible();
  });
});