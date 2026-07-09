import { test, expect } from '@playwright/test';
import * as fs from 'fs';
import * as path from 'path';
import { testCaseGenerator } from '../../ai/testCaseGenerator';

test.describe('AISTLC Phase 3 - AI Test Design & Case Generation', () => {
  test('Automatically generate Positive, Negative, Boundary, Security, and Accessibility scenarios', async () => {
    const { testCases, markdown } = await testCaseGenerator.generateTestCases();

    expect(testCases.length).toBeGreaterThan(0);
    expect(markdown).toContain('AI Generated Test Cases');

    const jsonPath = path.resolve(process.cwd(), 'testdata', 'ai_test_cases.json');
    const mdPath = path.resolve(process.cwd(), 'reports', 'AI_Test_Cases.md');
    expect(fs.existsSync(jsonPath)).toBe(true);
    expect(fs.existsSync(mdPath)).toBe(true);
  });
});
