import { test, expect } from '@playwright/test';
import * as fs from 'fs';
import * as path from 'path';
import { LoginPage } from '../../pages/LoginPage';
import { defectClassifier } from '../../ai/defectClassifier';

test.describe('AISTLC Phase 7 - AI Defect Classification & Triage', () => {
  test('Analyze locked-out login failure and classify severity, priority, and root cause', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('locked_out_user', 'secret_sauce');

    const errorMessageText = await loginPage.getErrorMessageText();
    const mockStackTrace = `Error: Locator assertion failed: Epic sadface: Sorry, this user has been locked out.\n    at LoginPage.login (pages/LoginPage.ts:25:5)`;

    const defectReport = await defectClassifier.classifyDefect(
      errorMessageText,
      mockStackTrace,
      'LoginPage.login(locked_out_user)'
    );

    expect(defectReport.defectTitle).toBeDefined();
    expect(defectReport.severity).toMatch(/Critical|High|Medium|Low/);
    expect(defectReport.priority).toMatch(/P1|P2|P3|P4/);

    const reportPath = path.resolve(process.cwd(), 'reports', 'AI_Defect_Analysis_Report.md');
    expect(fs.existsSync(reportPath)).toBe(true);
  });
});
