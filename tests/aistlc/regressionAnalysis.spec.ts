import { test, expect } from '@playwright/test';
import * as fs from 'fs';
import * as path from 'path';
import { regressionAnalyzer } from '../../ai/regressionAnalyzer';

test.describe('AISTLC Phase 8 - AI Regression & Stability Analysis', () => {
  test('Compare previous run vs current run and generate AI regression stability report', async () => {
    const prevSummary = 'Build #42: 4 Passed, 0 Failed, Avg duration 1500ms';
    const currSummary = 'Build #43: 4 Passed, 0 Failed, Avg duration 1380ms across all core SauceDemo paths';

    const report = await regressionAnalyzer.analyzeRegression(prevSummary, currSummary);

    expect(report).toContain('Flaky Test');
    expect(report).toContain('High-Risk Functional Areas');

    const reportPath = path.resolve(process.cwd(), 'reports', 'AI_Regression_Report.md');
    expect(fs.existsSync(reportPath)).toBe(true);
  });
});
