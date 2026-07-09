import * as dotenv from 'dotenv';
import * as path from 'path';

dotenv.config({ path: path.resolve(process.cwd(), '.env') });

export interface OpenAIConfiguration {
  apiKey: string;
  model: string;
  confidenceThreshold: number;
  isMockMode: boolean;
}

export const openAIConfig: OpenAIConfiguration = {
  apiKey: process.env.OPENAI_API_KEY || '',
  model: process.env.OPENAI_MODEL || 'gpt-4o',
  confidenceThreshold: Number(process.env.AI_CONFIDENCE_THRESHOLD) || 90,
  isMockMode: !process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY.trim() === '' || process.env.AI_MOCK_MODE === 'true',
};
