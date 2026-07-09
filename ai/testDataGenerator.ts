import * as fs from 'fs';
import * as path from 'path';
import { openAIClient } from '../openai/client';
import { promptProvider } from '../openai/provider';

export interface CheckoutUserData {
  firstName: string;
  lastName: string;
  postalCode: string;
  category: 'Valid' | 'Boundary' | 'SQLi' | 'XSS' | 'SpecialChars';
}

export interface AITestDataSuite {
  validUsernames: string[];
  invalidUsernames: string[];
  checkoutUsers: CheckoutUserData[];
  sqlInjectionPayloads: string[];
  xssPayloads: string[];
}

export class TestDataGenerator {
  async generateTestData(): Promise<AITestDataSuite> {
    const prompt = promptProvider.loadPrompt('testdata.txt');

    const fallbackData: AITestDataSuite = {
      validUsernames: ['standard_user', 'problem_user', 'performance_glitch_user', 'error_user', 'visual_user'],
      invalidUsernames: ['locked_out_user', 'invalid_user_99', 'admin\' --', '<script>alert(1)</script>'],
      checkoutUsers: [
        {
          firstName: 'John',
          lastName: 'Doe',
          postalCode: '90210',
          category: 'Valid'
        },
        {
          firstName: 'A'.repeat(50),
          lastName: 'B'.repeat(50),
          postalCode: '99999-1234',
          category: 'Boundary'
        },
        {
          firstName: 'Robert\') DROP TABLE Users;--',
          lastName: 'SQLi',
          postalCode: '00000',
          category: 'SQLi'
        },
        {
          firstName: '<img src=x onerror=alert("xss")>',
          lastName: 'XSS Tester',
          postalCode: '12345',
          category: 'XSS'
        },
        {
          firstName: 'José-María',
          lastName: 'O\'Connor-Smïth',
          postalCode: 'SW1A 1AA',
          category: 'SpecialChars'
        }
      ],
      sqlInjectionPayloads: [
        "' OR '1'='1",
        "admin' --",
        "1'; DROP TABLE orders; --"
      ],
      xssPayloads: [
        "<script>alert('XSS')</script>",
        "<img src=x onerror=alert(1)>"
      ]
    };

    const rawResponse = await openAIClient.generateCompletion({
      systemPrompt: 'You are an AI Test Data Engineer generating synthetic testing data in strict JSON.',
      userPrompt: prompt,
      responseFormat: 'json',
      fallbackResponse: JSON.stringify(fallbackData, null, 2)
    });

    const parsed: any = openAIClient.parseJSON(rawResponse);
    const data: AITestDataSuite = {
      validUsernames: parsed.validUsernames || fallbackData.validUsernames,
      invalidUsernames: parsed.invalidUsernames || fallbackData.invalidUsernames,
      checkoutUsers: parsed.checkoutUsers || fallbackData.checkoutUsers,
      sqlInjectionPayloads: parsed.sqlInjectionPayloads || parsed.sqlInjectionInputs || parsed.sqlInjection || fallbackData.sqlInjectionPayloads,
      xssPayloads: parsed.xssPayloads || parsed.xss || fallbackData.xssPayloads,
    };

    const testdataDir = path.resolve(process.cwd(), 'testdata');
    if (!fs.existsSync(testdataDir)) {
      fs.mkdirSync(testdataDir, { recursive: true });
    }
    fs.writeFileSync(path.join(testdataDir, 'ai_test_data.json'), JSON.stringify(data, null, 2), 'utf-8');

    let md = `# AI Generated Synthetic Test Data Report\n\n`;
    md += `## 1. Authentication Test Data\n`;
    md += `- **Valid Usernames**: \`${data.validUsernames.join('`, `')}\`\n`;
    md += `- **Invalid / Negative Usernames**: \`${data.invalidUsernames.join('`, `')}\`\n\n`;
    md += `## 2. Checkout Form Synthetic Profiles\n`;
    md += `| First Name | Last Name | Postal Code | Category |\n`;
    md += `| :--- | :--- | :--- | :--- |\n`;
    for (const u of data.checkoutUsers) {
      md += `| \`${u.firstName}\` | \`${u.lastName}\` | \`${u.postalCode}\` | **${u.category}** |\n`;
    }
    md += `\n## 3. Security Payload Verification Data\n`;
    md += `- **SQL Injection Sample**: \`${(data.sqlInjectionPayloads && data.sqlInjectionPayloads[0]) || "' OR '1'='1"}\`\n`;
    md += `- **XSS Sample**: \`${(data.xssPayloads && data.xssPayloads[0]) || "<script>alert('XSS')</script>"}\`\n`;

    const reportsDir = path.resolve(process.cwd(), 'reports');
    if (!fs.existsSync(reportsDir)) {
      fs.mkdirSync(reportsDir, { recursive: true });
    }
    fs.writeFileSync(path.join(reportsDir, 'AI_Test_Data.md'), md, 'utf-8');

    return data;
  }
}

export const testDataGenerator = new TestDataGenerator();
