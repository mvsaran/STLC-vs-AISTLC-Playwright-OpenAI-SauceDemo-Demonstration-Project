import * as fs from 'fs';
import * as path from 'path';
import { openAIClient } from '../openai/client';
import { promptProvider } from '../openai/provider';

export class TestPlanner {
  async generateTestPlan(requirementSummary: string): Promise<string> {
    const prompt = promptProvider.loadPrompt('planning.txt', {
      REQUIREMENT_SUMMARY: requirementSummary
    });

    const fallbackPlan = `# AI Test Plan: SauceDemo E-Commerce Automation Suite

## 1. Test Strategy & Automation Scope
- **Framework**: Playwright Test with strict TypeScript Page Object Model (POM).
- **Target Application**: SauceDemo (\`https://www.saucedemo.com/\`).
- **Scope**: End-to-end user journeys (Login -> Inventory -> Detail -> Cart -> Checkout -> Logout).

## 2. In-Scope vs Out-of-Scope Items
- **In-Scope**: Functional purchase flows, cart badge reactivity, negative authentication, form validations.
- **Out-of-Scope**: Payment gateway bank authorization (simulated by SauceDemo sandbox).

## 3. Risk Assessment Matrix
| Risk Area | Probability | Impact | Mitigation Strategy |
| :--- | :--- | :--- | :--- |
| UI Selector Changes | Low | High | Use robust \`data-test\` attributes and clean POM encapsulation |
| Cart State Flakiness | Low | Medium | Automated retry and deterministic state teardown |

## 4. Test Priorities & Environment Strategy
- **P1 (Critical)**: Login & End-to-End Checkout
- **P2 (High)**: Add/Remove Cart Items & Badge Counts
- **P3 (Medium)**: Product Detail Page navigation & Logout

## 5. Entry Criteria
- SauceDemo target URL accessible (\`HTTP 200 OK\`).
- Test environment credentials available (\`standard_user\`, \`locked_out_user\`).

## 6. Exit Criteria
- 100% pass rate on P1 & P2 automated test suites.
- Zero open Critical/High priority defects.
`;

    const plan = await openAIClient.generateCompletion({
      systemPrompt: 'You are an AI QA Strategist and Lead Test Manager.',
      userPrompt: prompt,
      fallbackResponse: fallbackPlan
    });

    const reportsDir = path.resolve(process.cwd(), 'reports');
    if (!fs.existsSync(reportsDir)) {
      fs.mkdirSync(reportsDir, { recursive: true });
    }

    const outputPath = path.join(reportsDir, 'AI_Test_Plan.md');
    fs.writeFileSync(outputPath, plan, 'utf-8');
    return plan;
  }
}

export const testPlanner = new TestPlanner();
