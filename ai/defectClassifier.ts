import * as fs from 'fs';
import * as path from 'path';
import { openAIClient } from '../openai/client';
import { promptProvider } from '../openai/provider';

export interface AIDefectClassification {
  defectTitle: string;
  severity: 'Critical' | 'High' | 'Medium' | 'Low';
  priority: 'P1' | 'P2' | 'P3' | 'P4';
  rootCause: string;
  suggestedFix: string;
  riskAssessment: string;
}

export class DefectClassifier {
  async classifyDefect(errorMessage: string, stackTrace: string, failedStep: string): Promise<AIDefectClassification> {
    const prompt = promptProvider.loadPrompt('defect.txt', {
      ERROR_MESSAGE: errorMessage,
      STACK_TRACE: stackTrace,
      FAILED_STEP: failedStep
    });

    const fallbackDefect: AIDefectClassification = {
      defectTitle: `Automation Failure: ${failedStep}`,
      severity: errorMessage.includes('locked out') ? 'High' : 'Medium',
      priority: errorMessage.includes('locked out') ? 'P2' : 'P3',
      rootCause: errorMessage.includes('locked out')
        ? 'Authentication guard blocked user account due to locked credentials rule.'
        : 'Selector target or assertion state mismatch encountered during interaction.',
      suggestedFix: errorMessage.includes('locked out')
        ? 'Verify credentials in test data or handle locked-out user notification explicitly.'
        : 'Update page locator attribute to use stable data-test selector.',
      riskAssessment: 'Low risk to core functionality if expected negative test case; High risk if blocking checkout.'
    };

    const rawResponse = await openAIClient.generateCompletion({
      systemPrompt: 'You are an AI Defect Triage & Root Cause Analysis Expert.',
      userPrompt: prompt,
      responseFormat: 'json',
      fallbackResponse: JSON.stringify(fallbackDefect, null, 2)
    });

    const parsed = openAIClient.parseJSON<AIDefectClassification>(rawResponse);
    const defect = parsed.severity ? parsed : fallbackDefect;

    const reportsDir = path.resolve(process.cwd(), 'reports');
    if (!fs.existsSync(reportsDir)) {
      fs.mkdirSync(reportsDir, { recursive: true });
    }

    const md = `# AI Defect Analysis Report

## Defect Summary
- **Title**: ${defect.defectTitle}
- **Severity**: **${defect.severity}**
- **Priority**: **${defect.priority}**

## Root Cause Analysis
${defect.rootCause}

## Suggested Engineering Fix
\`\`\`text
${defect.suggestedFix}
\`\`\`

## Risk & Impact Assessment
${defect.riskAssessment}
`;

    fs.writeFileSync(path.join(reportsDir, 'AI_Defect_Analysis_Report.md'), md, 'utf-8');

    return defect;
  }
}

export const defectClassifier = new DefectClassifier();
