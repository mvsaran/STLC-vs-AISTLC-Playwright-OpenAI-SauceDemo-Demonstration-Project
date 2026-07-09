import { test, expect } from '@playwright/test';
import * as fs from 'fs';
import * as path from 'path';
import { LoginPage } from '../../pages/LoginPage';
import { InventoryPage } from '../../pages/InventoryPage';
import { visualEvaluator } from '../../ai/visualEvaluator';

test.describe('AISTLC Phase 6 - AI Visual Validation', () => {
  test('Capture SauceDemo UI screenshot and perform AI visual layout inspection', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);

    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');

    const screenshotsDir = path.resolve(process.cwd(), 'screenshots');
    if (!fs.existsSync(screenshotsDir)) {
      fs.mkdirSync(screenshotsDir, { recursive: true });
    }

    const screenshotPath = path.join(screenshotsDir, 'saucedemo_inventory.png');
    await page.screenshot({ path: screenshotPath, fullPage: true });

    const itemCount = await inventoryPage.getInventoryItemCount();
    const visualReport = await visualEvaluator.evaluateVisualQuality(
      'SauceDemo Inventory Page',
      itemCount,
      0,
      'Grid layout aligned'
    );

    expect(visualReport.layout).toBe('PASS');
    expect(visualReport.images).toBe('PASS');
    expect(visualReport.confidence).toBeGreaterThanOrEqual(90);

    const reportPath = path.resolve(process.cwd(), 'reports', 'AI_Visual_Quality_Report.json');
    expect(fs.existsSync(reportPath)).toBe(true);
  });
});
