import { test, expect } from '@playwright/test';
import * as fs from 'fs';
import * as path from 'path';
import { testDataGenerator } from '../../ai/testDataGenerator';

test.describe('AISTLC Phase 4 - Synthetic Test Data Generation', () => {
  test('Generate valid/invalid usernames, boundary checkout inputs, SQLi, and XSS payloads', async () => {
    const data = await testDataGenerator.generateTestData();

    expect(data.validUsernames.length).toBeGreaterThan(0);
    expect(data.checkoutUsers.length).toBeGreaterThan(0);
    expect(data.sqlInjectionPayloads.length).toBeGreaterThan(0);

    const jsonPath = path.resolve(process.cwd(), 'testdata', 'ai_test_data.json');
    const mdPath = path.resolve(process.cwd(), 'reports', 'AI_Test_Data.md');
    expect(fs.existsSync(jsonPath)).toBe(true);
    expect(fs.existsSync(mdPath)).toBe(true);
  });
});
