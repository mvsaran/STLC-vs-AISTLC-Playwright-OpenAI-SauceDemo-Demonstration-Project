import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { InventoryPage } from '../../pages/InventoryPage';
import { executionEvaluator } from '../../ai/executionEvaluator';

test.describe('AISTLC Phase 5 - AI Execution Analysis', () => {
  test('Execute live SauceDemo test and have AI Senior QA Architect evaluate metrics', async ({ page }) => {
    const startTime = Date.now();
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);

    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');
    await inventoryPage.addItemToCartByName('Sauce Labs Backpack');

    const durationMs = Date.now() - startTime;
    const badgeText = await inventoryPage.getCartBadgeCount();

    const evalResult = await executionEvaluator.evaluateExecution(
      'SauceDemo Login and Add to Cart Execution',
      badgeText === '1' ? 'PASSED' : 'FAILED',
      durationMs,
      badgeText === '1' ? 'Cart badge verified successfully as 1' : 'Cart badge assertion mismatch'
    );

    expect(evalResult.verdict).toBeDefined();
    expect(evalResult.confidenceScore).toBeGreaterThanOrEqual(90);
  });
});
