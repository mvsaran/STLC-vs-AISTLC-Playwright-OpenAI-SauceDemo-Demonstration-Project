import OpenAI from 'openai';
import { openAIConfig } from './config';

export interface AICompletionRequest {
  systemPrompt: string;
  userPrompt: string;
  temperature?: number;
  responseFormat?: 'json' | 'text';
  fallbackResponse?: string;
}

export class OpenAIClient {
  private client: OpenAI | null = null;

  constructor() {
    if (!openAIConfig.isMockMode) {
      this.client = new OpenAI({
        apiKey: openAIConfig.apiKey,
      });
    }
  }

  /**
   * Executes a prompt completion with automatic retry, rate-limit handling, and offline fallback capability.
   */
  async generateCompletion(request: AICompletionRequest): Promise<string> {
    const { systemPrompt, userPrompt, temperature = 0.2, responseFormat = 'text', fallbackResponse } = request;

    if (openAIConfig.isMockMode || !this.client) {
      console.log(' [OpenAI Client] Using simulated AI engine response (Offline/Demonstration mode)');
      return fallbackResponse || '';
    }

    const maxRetries = 3;
    let attempt = 0;
    while (attempt < maxRetries) {
      try {
        const response = await this.client.chat.completions.create({
          model: openAIConfig.model,
          temperature,
          messages: [
            { role: 'system', content: systemPrompt },
            { role: 'user', content: userPrompt }
          ],
          response_format: responseFormat === 'json' ? { type: 'json_object' } : undefined,
        });

        const content = response.choices[0]?.message?.content;
        if (!content) {
          throw new Error('Received empty response from OpenAI');
        }
        return content;
      } catch (error: any) {
        attempt++;
        const isRateLimit = error?.status === 429 || error?.message?.includes('429');
        console.warn(` [OpenAI Client] Attempt ${attempt} failed: ${error?.message || error}`);

        if (attempt >= maxRetries || (!isRateLimit && error?.status >= 400 && error?.status < 500)) {
          if (fallbackResponse) {
            console.warn(' [OpenAI Client] Falling back to structured AI demonstration output.');
            return fallbackResponse;
          }
          throw error;
        }

        const delayMs = Math.pow(2, attempt) * 1000;
        await new Promise(resolve => setTimeout(resolve, delayMs));
      }
    }

    return fallbackResponse || '';
  }

  /**
   * Helper to parse JSON from AI response text cleanly
   */
  parseJSON<T>(rawText: string): T {
    try {
      const clean = rawText
        .replace(/```json/gi, '')
        .replace(/```/g, '')
        .trim();
      return JSON.parse(clean);
    } catch (err) {
      throw new Error(`Failed to parse structured JSON response from AI: ${rawText}`);
    }
  }
}

export const openAIClient = new OpenAIClient();
