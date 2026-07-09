import { test, expect } from '@playwright/test';
import * as fs from 'fs';
import * as path from 'path';
import { requirementAnalyzer } from '../../ai/requirementAnalyzer';

test.describe('AISTLC Phase 1 - Requirement Analysis', () => {
  test('Analyze SauceDemo purchase requirement with AI and output report', async () => {
    const requirementText = 'A user should successfully purchase a product on SauceDemo e-commerce website.';
    const report = await requirementAnalyzer.analyzeRequirement(requirementText);

    expect(report).toContain('Functional Requirements');
    expect(report).toContain('Acceptance Criteria');

    const reportPath = path.resolve(process.cwd(), 'reports', 'AI_Requirement_Analysis_Report.md');
    expect(fs.existsSync(reportPath)).toBe(true);
  });
});
