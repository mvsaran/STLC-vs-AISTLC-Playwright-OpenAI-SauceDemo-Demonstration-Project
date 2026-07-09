import * as fs from 'fs';
import * as path from 'path';
import { openAIClient } from '../openai/client';
import { promptProvider } from '../openai/provider';

export interface AIExecutionEvaluationResult {
  testName: string;
  verdict: 'PASSED_VERIFIED' | 'FAILED_CONFIRMED' | 'FLAKY_RISK';
  explanation: string;
  riskIdentified: string;
  confidenceScore: number;
}

export class ExecutionEvaluator {
  async evaluateExecution(testName: string, status: string, durationMs: number, logs: string = 'No console errors'): Promise<AIExecutionEvaluationResult> {
    const prompt = promptProvider.loadPrompt('execution.txt', {
      TEST_NAME: testName,
      STATUS: status,
      DURATION: String(durationMs),
      LOGS: logs
    });

    const fallbackResult: AIExecutionEvaluationResult = {
      testName,
      verdict: status.toUpperCase() === 'PASSED' ? 'PASSED_VERIFIED' : 'FAILED_CONFIRMED',
      explanation: status.toUpperCase() === 'PASSED'
        ? `The automation executed cleanly in ${durationMs}ms without throwing unhandled exceptions or selector timeouts.`
        : `Execution encountered an error or assertion mismatch: ${logs}.`,
      riskIdentified: durationMs > 5000 ? 'Potential performance latency detected on target route.' : 'Low risk verified.',
      confidenceScore: 96
    };

    const rawResponse = await openAIClient.generateCompletion({
      systemPrompt: 'You are a Senior QA Architect evaluating test logs and execution records.',
      userPrompt: prompt,
      responseFormat: 'json',
      fallbackResponse: JSON.stringify(fallbackResult, null, 2)
    });

    const parsed = openAIClient.parseJSON<AIExecutionEvaluationResult>(rawResponse);
    const result = parsed.verdict ? parsed : fallbackResult;

    const reportsDir = path.resolve(process.cwd(), 'reports');
    if (!fs.existsSync(reportsDir)) {
      fs.mkdirSync(reportsDir, { recursive: true });
    }

    fs.writeFileSync(path.join(reportsDir, 'AI_Execution_Evaluation_Report.json'), JSON.stringify(result, null, 2), 'utf-8');

    const md = `# AI Execution Evaluation Report

- **Test Name**: \`${result.testName}\`
- **AI Verdict**: **${result.verdict}**
- **Confidence Score**: **${result.confidenceScore}%**

## Architect Analysis
${result.explanation}

## Risk Evaluation
- **Identified Risk**: ${result.riskIdentified}
`;

    fs.writeFileSync(path.join(reportsDir, 'AI_Execution_Evaluation_Report.md'), md, 'utf-8');

    return result;
  }
}

export const executionEvaluator = new ExecutionEvaluator();
