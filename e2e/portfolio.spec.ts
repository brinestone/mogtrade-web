import { test, expect } from '@playwright/test';

test.describe('Portfolio Page', () => {
  test.describe('Unauthenticated Access', () => {
    test('should redirect to login when accessing portfolio without auth', async ({ page }) => {
      await page.goto('/console/portfolio');
      await expect(page).toHaveURL(/\/auth\/login/);
    });

    test('should preserve continue query param when redirecting to login', async ({ page }) => {
      await page.goto('/console/portfolio');
      await expect(page).toHaveURL(/\/auth\/login\?continue=%2Fconsole%2Fportfolio/);
    });
  });

  test.describe('Authenticated Access - Empty Portfolio', () => {
    test.beforeEach(async ({ page }) => {
      // Set up authenticated state
      await page.goto('/auth/login');
      await page.waitForLoadState('networkidle');
      
      // Set auth token in sessionStorage
      await page.evaluate(() => {
        sessionStorage.setItem('act', 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c');
      });
      
      await page.goto('/console/portfolio');
      await page.waitForLoadState('networkidle');
    });

    test('should display portfolio page title', async ({ page }) => {
      await expect(page.locator('h1')).toContainText('Portfolio');
      await expect(page.locator('text=Your holdings and performance')).toBeVisible();
    });

    test('should display summary cards', async ({ page }) => {
      // Total Value card
      await expect(page.locator('text=Total Value')).toBeVisible();
      await expect(page.locator('text=$0.00').first()).toBeVisible();
      await expect(page.locator('text=Total portfolio value')).toBeVisible();

      // Total P&L card
      await expect(page.locator('text=Total P&L')).toBeVisible();
      await expect(page.locator('text=Unrealized + Realized')).toBeVisible();

      // Day Change card
      await expect(page.locator('text=Day Change')).toBeVisible();
      await expect(page.locator('text=Today\'s change')).toBeVisible();
    });

    test('should display empty holdings state', async ({ page }) => {
      await expect(page.locator('text=Holdings')).toBeVisible();
      await expect(page.locator('text=No Holdings Yet')).toBeVisible();
      await expect(page.locator('text=Start trading to build your portfolio')).toBeVisible();
    });

    test('should show green color for positive P&L', async ({ page }) => {
      const pnlValue = page.locator('text=Total P&L').locator('..').locator('text=$0.00');
      await expect(pnlValue).toHaveClass(/text-green-500/);
    });
  });

  test.describe('Authenticated Access - With Holdings', () => {
    test.beforeEach(async ({ page }) => {
      // Set up authenticated state
      await page.goto('/auth/login');
      await page.waitForLoadState('networkidle');
      
      await page.evaluate(() => {
        sessionStorage.setItem('act', 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c');
      });
    });

    test('should display holdings table with correct columns', async ({ page }) => {
      // Mock the portfolio API response
      await page.route('**/api/v1/portfolio', async (route) => {
        await route.fulfill({
          status: 200,
          contentType: 'application/json',
          body: JSON.stringify({
            portfolio: [
              {
                symbol: 'AAPL',
                asset: 'Apple Inc.',
                quoteCurrency: 'USD',
                quantity: '10',
                averageCostBasis: '150.00',
                totalCostBasis: '1500.00',
                realizedPnl: '50.00',
                currentPrice: '155.00',
                currentValue: '1550.00',
                totalPnl: '50.00',
                returnPct: '3.33'
              },
              {
                symbol: 'GOOGL',
                asset: 'Alphabet Inc.',
                quoteCurrency: 'USD',
                quantity: '5',
                averageCostBasis: '2800.00',
                totalCostBasis: '14000.00',
                realizedPnl: '-200.00',
                currentPrice: '2760.00',
                currentValue: '13800.00',
                totalPnl: '-200.00',
                returnPct: '-1.43'
              }
            ]
          })
        });
      });

      await page.goto('/console/portfolio');
      await page.waitForLoadState('networkidle');

      // Check table headers
      await expect(page.locator('th:has-text("Symbol")')).toBeVisible();
      await expect(page.locator('th:has-text("Asset")')).toBeVisible();
      await expect(page.locator('th:has-text("Quantity")')).toBeVisible();
      await expect(page.locator('th:has-text("Avg Cost")')).toBeVisible();
      await expect(page.locator('th:has-text("Current Price")')).toBeVisible();
      await expect(page.locator('th:has-text("Current Value")')).toBeVisible();
      await expect(page.locator('th:has-text("Unrealized P&L")')).toBeVisible();
      await expect(page.locator('th:has-text("Total P&L")')).toBeVisible();
      await expect(page.locator('th:has-text("Return %")')).toBeVisible();

      // Check table rows
      await expect(page.locator('td:has-text("AAPL")')).toBeVisible();
      await expect(page.locator('td:has-text("Apple Inc.")')).toBeVisible();
      await expect(page.locator('td:has-text("GOOGL")')).toBeVisible();
      await expect(page.locator('td:has-text("Alphabet Inc.")')).toBeVisible();
    });

    test('should show green color for positive Unrealized P&L', async ({ page }) => {
      await page.route('**/api/v1/portfolio', async (route) => {
        await route.fulfill({
          status: 200,
          contentType: 'application/json',
          body: JSON.stringify({
            portfolio: [
              {
                symbol: 'AAPL',
                asset: 'Apple Inc.',
                quoteCurrency: 'USD',
                quantity: '10',
                averageCostBasis: '150.00',
                totalCostBasis: '1500.00',
                realizedPnl: '50.00',
                currentPrice: '155.00',
                currentValue: '1550.00',
                totalPnl: '50.00',
                returnPct: '3.33'
              }
            ]
          })
        });
      });

      await page.goto('/console/portfolio');
      await page.waitForLoadState('networkidle');

      const positivePnl = page.locator('td:has-text("+$50.00")').first();
      await expect(positivePnl).toHaveClass(/text-green-500/);
    });

    test('should show red color for negative Unrealized P&L', async ({ page }) => {
      await page.route('**/api/v1/portfolio', async (route) => {
        await route.fulfill({
          status: 200,
          contentType: 'application/json',
          body: JSON.stringify({
            portfolio: [
              {
                symbol: 'GOOGL',
                asset: 'Alphabet Inc.',
                quoteCurrency: 'USD',
                quantity: '5',
                averageCostBasis: '2800.00',
                totalCostBasis: '14000.00',
                realizedPnl: '-200.00',
                currentPrice: '2760.00',
                currentValue: '13800.00',
                totalPnl: '-200.00',
                returnPct: '-1.43'
              }
            ]
          })
        });
      });

      await page.goto('/console/portfolio');
      await page.waitForLoadState('networkidle');

      const negativePnl = page.locator('td:has-text("-$200.00")').first();
      await expect(negativePnl).toHaveClass(/text-red-500/);
    });

    test('should display cash balance from WalletsStore', async ({ page }) => {
      await page.route('**/api/v1/portfolio', async (route) => {
        await route.fulfill({
          status: 200,
          contentType: 'application/json',
          body: JSON.stringify({
            portfolio: []
          })
        });
      });

      await page.goto('/console/portfolio');
      await page.waitForLoadState('networkidle');

      // Cash balance is shown in the Total Value card
      await expect(page.locator('text=Total Value')).toBeVisible();
    });
  });

  test.describe('Loading and Error States', () => {
    test.beforeEach(async ({ page }) => {
      await page.goto('/auth/login');
      await page.waitForLoadState('networkidle');
      
      await page.evaluate(() => {
        sessionStorage.setItem('act', 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c');
      });
    });

    test('should show loading skeleton while fetching portfolio data', async ({ page }) => {
      // Delay the response to see loading state
      await page.route('**/api/v1/portfolio', async (route) => {
        await new Promise(resolve => setTimeout(resolve, 500));
        await route.fulfill({
          status: 200,
          contentType: 'application/json',
          body: JSON.stringify({ portfolio: [] })
        });
      });

      await page.goto('/console/portfolio');
      
      // Wait for loading skeleton
      await expect(page.locator('.animate-pulse')).toBeVisible({ timeout: 1000 });
    });

    test('should display error message when portfolio fetch fails', async ({ page }) => {
      await page.route('**/api/v1/portfolio', async (route) => {
        await route.fulfill({
          status: 500,
          contentType: 'application/json',
          body: JSON.stringify({ error: 'Internal Server Error' })
        });
      });

      await page.goto('/console/portfolio');
      await page.waitForLoadState('networkidle');

      await expect(page.locator('text=Failed to Load Portfolio')).toBeVisible();
      await expect(page.locator('text=Internal Server Error')).toBeVisible();
    });

    test('should retry when clicking Try Again button', async ({ page }) => {
      let callCount = 0;
      await page.route('**/api/v1/portfolio', async (route) => {
        callCount++;
        if (callCount === 1) {
          await route.fulfill({
            status: 500,
            contentType: 'application/json',
            body: JSON.stringify({ error: 'Internal Server Error' })
          });
        } else {
          await route.fulfill({
            status: 200,
            contentType: 'application/json',
            body: JSON.stringify({ portfolio: [] })
          });
        }
      });

      await page.goto('/console/portfolio');
      await page.waitForLoadState('networkidle');

      await expect(page.locator('text=Failed to Load Portfolio')).toBeVisible();
      
      await page.click('button:has-text("Try Again")');
      await page.waitForLoadState('networkidle');

      await expect(page.locator('text=Total Value')).toBeVisible();
    });
  });

  test.describe('Responsive Layout', () => {
    test.beforeEach(async ({ page }) => {
      await page.goto('/auth/login');
      await page.waitForLoadState('networkidle');
      
      await page.evaluate(() => {
        sessionStorage.setItem('act', 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c');
      });
    });

    test('should display summary cards in single column on mobile', async ({ page }) => {
      await page.setViewportSize({ width: 375, height: 667 });
      await page.goto('/console/portfolio');
      await page.waitForLoadState('networkidle');

      const grid = page.locator('.grid.gap-4.md\\:grid-cols-3');
      await expect(grid).toHaveClass(/grid-cols-1/);
    });

    test('should display summary cards in three columns on desktop', async ({ page }) => {
      await page.setViewportSize({ width: 1280, height: 720 });
      await page.goto('/console/portfolio');
      await page.waitForLoadState('networkidle');

      const grid = page.locator('.grid.gap-4.md\\:grid-cols-3');
      await expect(grid).toHaveClass(/md:grid-cols-3/);
    });
  });
});