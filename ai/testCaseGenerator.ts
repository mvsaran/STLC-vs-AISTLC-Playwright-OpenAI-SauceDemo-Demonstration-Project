import * as fs from 'fs';
import * as path from 'path';
import { openAIClient } from '../openai/client';
import { promptProvider } from '../openai/provider';

export interface AITestCase {
  id: string;
  category: 'Positive' | 'Negative' | 'Boundary' | 'Security' | 'Accessibility' | 'Regression';
  title: string;
  preconditions: string;
  steps: string[];
  expectedResult: string;
}

export class TestCaseGenerator {
  async generateTestCases(autUrl: string = 'https://www.saucedemo.com/'): Promise<{ testCases: AITestCase[]; markdown: string }> {
    const prompt = promptProvider.loadPrompt('testcase.txt', {
      AUT_URL: autUrl
    });

    const fallbackData: { testCases: AITestCase[] } = {
      testCases: [
        {
          id: 'TC-POS-01',
          category: 'Positive',
          title: 'Successful E2E Product Purchase Workflow',
          preconditions: 'User navigates to SauceDemo login page.',
          steps: [
            'Enter username standard_user and password secret_sauce.',
            'Click Login button.',
            'Click Add to cart for Sauce Labs Backpack.',
            'Click shopping cart link.',
            'Click Checkout button.',
            'Enter First Name John, Last Name Doe, Postal Code 90210 and click Continue.',
            'Verify order overview and click Finish.'
          ],
          expectedResult: 'Order confirmation header Thank you for your order! is displayed.'
        },
        {
          id: 'TC-NEG-01',
          category: 'Negative',
          title: 'Login attempt with locked out user credentials',
          preconditions: 'User navigates to SauceDemo login page.',
          steps: [
            'Enter username locked_out_user and password secret_sauce.',
            'Click Login button.'
          ],
          expectedResult: 'Error banner displays: Epic sadface: Sorry, this user has been locked out.'
        },
        {
          id: 'TC-BND-01',
          category: 'Boundary',
          title: 'Add all 6 products to cart and verify badge counter',
          preconditions: 'User logged in as standard_user.',
          steps: [
            'Click Add to cart on all 6 inventory items.',
            'Check shopping cart badge.'
          ],
          expectedResult: 'Cart badge displays number 6 accurately.'
        },
        {
          id: 'TC-SEC-01',
          category: 'Security',
          title: 'Direct URL bypass protection for checkout page',
          preconditions: 'User is unauthenticated.',
          steps: [
            'Navigate directly to https://www.saucedemo.com/checkout-step-one.html.'
          ],
          expectedResult: 'User is redirected or shown error requiring login.'
        },
        {
          id: 'TC-ACC-01',
          category: 'Accessibility',
          title: 'Keyboard navigation order through login form',
          preconditions: 'User navigates to login page.',
          steps: [
            'Tab from Username input to Password input to Login button.'
          ],
          expectedResult: 'Focus indicators clearly visible and tab order is logical.'
        },
        {
          id: 'TC-REG-01',
          category: 'Regression',
          title: 'Add item, remove item, and verify cart badge clears',
          preconditions: 'User logged in as standard_user.',
          steps: [
            'Add Sauce Labs Bolt T-Shirt to cart (badge shows 1).',
            'Click Remove button.',
            'Verify cart badge disappear or shows 0.'
          ],
          expectedResult: 'Cart badge is removed or updated to 0 immediately.'
        }
      ]
    };

    const rawResponse = await openAIClient.generateCompletion({
      systemPrompt: 'You are an AI Test Design Expert producing structured JSON test cases.',
      userPrompt: prompt,
      responseFormat: 'json',
      fallbackResponse: JSON.stringify(fallbackData, null, 2)
    });

    const parsed: any = openAIClient.parseJSON(rawResponse);
    const testCases: AITestCase[] = parsed.testCases || parsed.test_cases || (Array.isArray(parsed) ? parsed : fallbackData.testCases);

    const testdataDir = path.resolve(process.cwd(), 'testdata');
    if (!fs.existsSync(testdataDir)) {
      fs.mkdirSync(testdataDir, { recursive: true });
    }
    fs.writeFileSync(path.join(testdataDir, 'ai_test_cases.json'), JSON.stringify({ testCases }, null, 2), 'utf-8');

    let md = `# AI Generated Test Cases (SauceDemo)\n\n`;
    md += `| ID | Category | Title | Preconditions | Expected Result |\n`;
    md += `| :--- | :--- | :--- | :--- | :--- |\n`;
    for (const tc of testCases) {
      md += `| **${tc.id}** | \`${tc.category}\` | ${tc.title} | ${tc.preconditions} | ${tc.expectedResult} |\n`;
    }

    const reportsDir = path.resolve(process.cwd(), 'reports');
    if (!fs.existsSync(reportsDir)) {
      fs.mkdirSync(reportsDir, { recursive: true });
    }
    fs.writeFileSync(path.join(reportsDir, 'AI_Test_Cases.md'), md, 'utf-8');

    return { testCases, markdown: md };
  }
}

export const testCaseGenerator = new TestCaseGenerator();
