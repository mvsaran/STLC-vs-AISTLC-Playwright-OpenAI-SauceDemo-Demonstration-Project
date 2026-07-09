import * as fs from 'fs';
import * as path from 'path';
import { openAIClient } from '../openai/client';
import { promptProvider } from '../openai/provider';

export class RequirementAnalyzer {
  async analyzeRequirement(requirementText: string): Promise<string> {
    const prompt = promptProvider.loadPrompt('requirement.txt', {
      REQUIREMENT: requirementText
    });

    const fallbackReport = `# AI Requirement Analysis Report: SauceDemo E-Commerce Purchase Workflow

## 1. Functional Requirements
- **FR-01**: Users must be able to log in with valid credentials (\`standard_user\`).
- **FR-02**: Users must be able to browse available inventory products and view prices.
- **FR-03**: Users must be able to add one or multiple products to their shopping cart and see the badge counter update accurately.
- **FR-04**: Users must be able to remove items from the shopping cart.
- **FR-05**: Users must be able to complete the multi-step checkout by providing First Name, Last Name, and Postal Code.
- **FR-06**: Users must receive a clear order completion confirmation header ("Thank you for your order!").

## 2. Non-Functional Requirements
- **Performance**: Product listing and cart transitions should render within 1500ms.
- **Usability**: Cart badge must update dynamically without page reloads.
- **Security**: Invalid or locked-out user credentials (\`locked_out_user\`) must be blocked with descriptive error messaging.

## 3. Acceptance Criteria (Given / When / Then)
- **AC-01 (Purchase Success)**:
  - *Given* a logged-in user on the products page
  - *When* they add "Sauce Labs Backpack" to cart and complete checkout with valid shipping info
  - *Then* the order confirmation page is shown with message "Thank you for your order!".

## 4. Edge Cases & Boundary Conditions
- Adding all 6 inventory items simultaneously.
- Submitting checkout form with empty First Name, Last Name, or Postal Code.
- Attempting to access \`/checkout-step-one.html\` directly without logging in.

## 5. Risk Analysis & Mitigation Strategies
- **Risk**: Cart session state loss during checkout transitions.
- **Mitigation**: End-to-end automated UI verification of badge consistency across all route changes.

## 6. Suggested Test Coverage Map
- **UI Functional Suite**: 100% core user journeys
- **Negative & Boundary Suite**: Form validation & authentication guards
`;

    const report = await openAIClient.generateCompletion({
      systemPrompt: 'You are a Senior QA Architect and Business Analyst specializing in e-commerce automation.',
      userPrompt: prompt,
      fallbackResponse: fallbackReport
    });

    const reportsDir = path.resolve(process.cwd(), 'reports');
    if (!fs.existsSync(reportsDir)) {
      fs.mkdirSync(reportsDir, { recursive: true });
    }

    const outputPath = path.join(reportsDir, 'AI_Requirement_Analysis_Report.md');
    fs.writeFileSync(outputPath, report, 'utf-8');
    return report;
  }
}

export const requirementAnalyzer = new RequirementAnalyzer();
