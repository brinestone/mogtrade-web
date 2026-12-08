import { test, expect } from '@playwright/test';

test.describe('Auth Flow - Login', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/auth/login');
    await page.waitForLoadState('networkidle');
  });

  test('should display login page with correct title', async ({ page }) => {
    await expect(page).toHaveTitle('Sign in to your Account');
    await expect(page.locator('text=Sign into Your Account')).toBeVisible();
  });

  test('should show email field initially', async ({ page }) => {
    await expect(page.locator('#email')).toBeVisible();
    await expect(page.locator('label:has-text("Email")')).toBeVisible();
  });

  test('should not show password field initially (flowStep 0)', async ({ page }) => {
    await expect(page.locator('#password')).not.toBeVisible();
  });

  test('should show password field after entering valid email and clicking Continue', async ({ page }) => {
    await page.fill('#email', 'test@example.com');
    await page.click('button:has-text("Continue")');
    await expect(page.locator('#password')).toBeVisible();
    await expect(page.locator('label:has-text("Password")')).toBeVisible();
  });

  test('should show validation error for invalid email format', async ({ page }) => {
    await page.fill('#email', 'invalid-email');
    await page.click('button:has-text("Continue")');
    await expect(page.locator('text=Invalid email address')).toBeVisible();
  });

  test('should show validation error for empty email', async ({ page }) => {
    await page.click('button:has-text("Continue")');
    await expect(page.locator('text=Email is required')).toBeVisible();
  });

  test('should show validation error for empty password after email step', async ({ page }) => {
    await page.fill('#email', 'test@example.com');
    await page.click('button:has-text("Continue")');
    await page.click('button:has-text("Sign in")');
    await expect(page.locator('text=Password is required')).toBeVisible();
  });

  test('should navigate to signup page when clicking signup link', async ({ page }) => {
    await page.click('a:has-text("Create an account")');
    await expect(page).toHaveURL(/\/auth\/signup/);
  });

  test('should navigate to password reset page when clicking forgot password link', async ({ page }) => {
    await page.click('a:has-text("Forgot password")');
    await expect(page).toHaveURL(/\/auth\/password-reset/);
  });
});

test.describe('Auth Flow - Signup', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/auth/signup');
    await page.waitForLoadState('networkidle');
  });

  test('should display signup page with correct title', async ({ page }) => {
    await expect(page).toHaveTitle('Create Your Account');
    await expect(page.locator('text=Create Your Account')).toBeVisible();
  });

  test('should show first name, last name, and email fields initially', async ({ page }) => {
    await expect(page.locator('#firstName')).toBeVisible();
    await expect(page.locator('#lastName')).toBeVisible();
    await expect(page.locator('#email')).toBeVisible();
  });

  test('should not show password fields initially (flowStep 0)', async ({ page }) => {
    await expect(page.locator('#password')).not.toBeVisible();
    await expect(page.locator('#confirmPassword')).not.toBeVisible();
  });

  test('should show password fields after entering valid name/email and clicking Continue', async ({ page }) => {
    await page.fill('#firstName', 'John');
    await page.fill('#lastName', 'Doe');
    await page.fill('#email', 'test@example.com');
    await page.click('button:has-text("Continue")');
    await expect(page.locator('#password')).toBeVisible();
    await expect(page.locator('#confirmPassword')).toBeVisible();
  });

  test('should show validation error for empty first name', async ({ page }) => {
    await page.fill('#lastName', 'Doe');
    await page.fill('#email', 'test@example.com');
    await page.click('button:has-text("Continue")');
    await expect(page.locator('text=First name is required')).toBeVisible();
  });

  test('should show validation error for empty last name', async ({ page }) => {
    await page.fill('#firstName', 'John');
    await page.fill('#email', 'test@example.com');
    await page.click('button:has-text("Continue")');
    await expect(page.locator('text=Last name is required')).toBeVisible();
  });

  test('should show validation error for invalid email format', async ({ page }) => {
    await page.fill('#firstName', 'John');
    await page.fill('#lastName', 'Doe');
    await page.fill('#email', 'invalid-email');
    await page.click('button:has-text("Continue")');
    await expect(page.locator('text=Invalid email address')).toBeVisible();
  });

  test('should show validation error for password less than 8 characters', async ({ page }) => {
    await page.fill('#firstName', 'John');
    await page.fill('#lastName', 'Doe');
    await page.fill('#email', 'test@example.com');
    await page.click('button:has-text("Continue")');
    await page.fill('#password', 'short');
    await page.fill('#confirmPassword', 'short');
    await page.click('button:has-text("Create Account")');
    await expect(page.locator('text=Password must be at least 8 characters')).toBeVisible();
  });

  test('should show validation error when passwords do not match', async ({ page }) => {
    await page.fill('#firstName', 'John');
    await page.fill('#lastName', 'Doe');
    await page.fill('#email', 'test@example.com');
    await page.click('button:has-text("Continue")');
    await page.fill('#password', 'password123');
    await page.fill('#confirmPassword', 'different123');
    await page.click('button:has-text("Create Account")');
    await expect(page.locator('text=Passwords do not match')).toBeVisible();
  });

  test('should navigate to login page when clicking login link', async ({ page }) => {
    await page.click('a:has-text("Sign in")');
    await expect(page).toHaveURL(/\/auth\/login/);
  });
});

test.describe('Auth Flow - Password Reset Request', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/auth/password-reset');
    await page.waitForLoadState('networkidle');
  });

  test('should display password reset request page with correct title', async ({ page }) => {
    await expect(page).toHaveTitle('Reset Your Password');
    await expect(page.locator('text=Reset Your Password')).toBeVisible();
    await expect(page.locator('text=Enter your email address and we\'ll send you a link to reset your password.')).toBeVisible();
  });

  test('should show email field', async ({ page }) => {
    await expect(page.locator('#email')).toBeVisible();
    await expect(page.locator('label:has-text("Email")')).toBeVisible();
  });

  test('should show validation error for empty email', async ({ page }) => {
    await page.click('button:has-text("Send Reset Link")');
    await expect(page.locator('text=Email is required')).toBeVisible();
  });

  test('should show validation error for invalid email format', async ({ page }) => {
    await page.fill('#email', 'invalid-email');
    await page.click('button:has-text("Send Reset Link")');
    await expect(page.locator('text=Invalid email address')).toBeVisible();
  });

  test('should navigate to reset sent page after successful request', async ({ page }) => {
    await page.fill('#email', 'test@example.com');
    await page.click('button:has-text("Send Reset Link")');
    await expect(page).toHaveURL(/\/auth\/password-reset\/sent/);
    await expect(page.locator('text=Check Your Email')).toBeVisible();
    await expect(page.locator('text=test@example.com')).toBeVisible();
  });

  test('should navigate to login page when clicking back to login link', async ({ page }) => {
    await page.click('a:has-text("Back to login")');
    await expect(page).toHaveURL(/\/auth\/login/);
  });
});

test.describe('Auth Flow - Reset Sent Page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/auth/password-reset/sent?email=test@example.com');
    await page.waitForLoadState('networkidle');
  });

  test('should display reset sent page with email', async ({ page }) => {
    await expect(page).toHaveTitle('Check Your Email');
    await expect(page.locator('text=Check Your Email')).toBeVisible();
    await expect(page.locator('text=test@example.com')).toBeVisible();
    await expect(page.locator('text=The link will expire in 1 hour')).toBeVisible();
  });

  test('should have resend email button', async ({ page }) => {
    await expect(page.locator('button:has-text("Resend Email")')).toBeVisible();
  });

  test('should reload page when clicking resend email', async ({ page }) => {
    await page.click('button:has-text("Resend Email")');
    await page.waitForLoadState('networkidle');
    await expect(page.locator('text=Check Your Email')).toBeVisible();
  });
});

test.describe('Auth Flow - Confirm Reset Token', () => {
  test('should show loading state initially', async ({ page }) => {
    await page.goto('/auth/password-reset/confirm?token=invalid-token');
    await expect(page.locator('text=Verifying reset token...')).toBeVisible();
    await expect(page.locator('hlm-spinner')).toBeVisible();
  });

  test('should show invalid token error for invalid token', async ({ page }) => {
    await page.goto('/auth/password-reset/confirm?token=invalid-token');
    await page.waitForLoadState('networkidle');
    await expect(page.locator('text=Invalid Token')).toBeVisible();
    await expect(page.locator('text=Invalid or expired reset token')).toBeVisible();
  });

  test('should show request new link button for invalid token', async ({ page }) => {
    await page.goto('/auth/password-reset/confirm?token=invalid-token');
    await page.waitForLoadState('networkidle');
    await expect(page.locator('button:has-text("Request New Link")')).toBeVisible();
  });

  test('should navigate to password reset request page when clicking request new link', async ({ page }) => {
    await page.goto('/auth/password-reset/confirm?token=invalid-token');
    await page.waitForLoadState('networkidle');
    await page.click('button:has-text("Request New Link")');
    await expect(page).toHaveURL(/\/auth\/password-reset/);
  });
});

test.describe('Auth Flow - New Password Page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/auth/password-reset/new?token=valid-token');
    await page.waitForLoadState('networkidle');
  });

  test('should display new password page with correct title', async ({ page }) => {
    await expect(page).toHaveTitle('Set New Password');
    await expect(page.locator('text=Set New Password')).toBeVisible();
  });

  test('should show password field initially', async ({ page }) => {
    await expect(page.locator('#password')).toBeVisible();
    await expect(page.locator('label:has-text("New Password")')).toBeVisible();
  });

  test('should not show confirm password field initially (flowStep 0)', async ({ page }) => {
    await expect(page.locator('#confirmPassword')).not.toBeVisible();
  });

  test('should show confirm password field after entering password and clicking Continue', async ({ page }) => {
    await page.fill('#password', 'newpassword123');
    await page.click('button:has-text("Continue")');
    await expect(page.locator('#confirmPassword')).toBeVisible();
    await expect(page.locator('label:has-text("Confirm Password")')).toBeVisible();
  });

  test('should show validation error for password less than 8 characters', async ({ page }) => {
    await page.fill('#password', 'short');
    await page.click('button:has-text("Continue")');
    await expect(page.locator('text=Password must be at least 8 characters')).toBeVisible();
  });

  test('should show validation error when passwords do not match', async ({ page }) => {
    await page.fill('#password', 'newpassword123');
    await page.click('button:has-text("Continue")');
    await page.fill('#confirmPassword', 'different123');
    await page.click('button:has-text("Update Password")');
    await expect(page.locator('text=Passwords do not match')).toBeVisible();
  });

  test('should navigate to login page after successful password reset', async ({ page }) => {
    await page.fill('#password', 'newpassword123');
    await page.click('button:has-text("Continue")');
    await page.fill('#confirmPassword', 'newpassword123');
    await page.click('button:has-text("Update Password")');
    await expect(page).toHaveURL(/\/auth\/login/);
    await expect(page.locator('text=reset=success')).toBeVisible();
  });
});

test.describe('Auth Flow - Route Guards', () => {
  test('should redirect authenticated user from login to console', async ({ page }) => {
    await page.goto('/auth/login');
    await page.waitForLoadState('networkidle');
    await page.evaluate(() => {
      localStorage.setItem('act', 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c');
    });
    await page.reload();
    await expect(page).toHaveURL(/\/console/);
  });

  test('should redirect authenticated user from signup to console', async ({ page }) => {
    await page.goto('/auth/signup');
    await page.waitForLoadState('networkidle');
    await page.evaluate(() => {
      localStorage.setItem('act', 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c');
    });
    await page.reload();
    await expect(page).toHaveURL(/\/console/);
  });

  test('should redirect authenticated user from password reset to console', async ({ page }) => {
    await page.goto('/auth/password-reset');
    await page.waitForLoadState('networkidle');
    await page.evaluate(() => {
      localStorage.setItem('act', 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c');
    });
    await page.reload();
    await expect(page).toHaveURL(/\/console/);
  });

  test('should redirect unauthenticated user from console to login', async ({ page }) => {
    await page.goto('/console');
    await expect(page).toHaveURL(/\/auth\/login/);
  });

  test('should preserve continue query param when redirecting to login', async ({ page }) => {
    await page.goto('/console/settings/kyc');
    await expect(page).toHaveURL(/\/auth\/login\?continue=%2Fconsole%2Fsettings%2Fkyc/);
  });
});

test.describe('Auth Flow - Registered Query Param', () => {
  test('should show success message when navigating to login with registered=true', async ({ page }) => {
    await page.goto('/auth/login?registered=true');
    await page.waitForLoadState('networkidle');
    await expect(page.locator('text=Account created successfully')).toBeVisible();
  });
});

test.describe('Auth Flow - Reset Success Query Param', () => {
  test('should show success message when navigating to login with reset=success', async ({ page }) => {
    await page.goto('/auth/login?reset=success');
    await page.waitForLoadState('networkidle');
    await expect(page.locator('text=Password reset successful')).toBeVisible();
  });
});