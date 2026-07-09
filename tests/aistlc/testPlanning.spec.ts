import { test, expect } from '@playwright/test';
import * as fs from 'fs';
import * as path from 'path';
import { testPlanner } from '../../ai/testPlanner';

test.describe('AISTLC Phase 2 - AI Test Planning', () => {
  test('Generate detailed AI Test Plan for SauceDemo e-commerce application', async () => {
    const summary = 'SauceDemo E-Commerce multi-step checkout and cart management automation suite.';
    const plan = await testPlanner.generateTestPlan(summary);

    expect(plan).toContain('Test Strategy');
    expect(plan).toContain('Risk Assessment');
    expect(plan).toContain('Entry Criteria');

    const reportPath = path.resolve(process.cwd(), 'reports', 'AI_Test_Plan.md');
    expect(fs.existsSync(reportPath)).toBe(true);
  });
});
