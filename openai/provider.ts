import * as fs from 'fs';
import * as path from 'path';

export class PromptProvider {
  private promptsDirectory: string;

  constructor(promptsDir?: string) {
    this.promptsDirectory = promptsDir || path.resolve(process.cwd(), 'prompts');
  }

  /**
   * Loads a prompt template from the prompts folder and interpolates placeholders.
   */
  loadPrompt(filename: string, variables: Record<string, string> = {}): string {
    const promptPath = path.join(this.promptsDirectory, filename);
    if (!fs.existsSync(promptPath)) {
      throw new Error(`Prompt file not found at path: ${promptPath}`);
    }

    let template = fs.readFileSync(promptPath, 'utf-8');
    for (const [key, value] of Object.entries(variables)) {
      const placeholder = new RegExp(`\\{\\{${key}\\}\\}`, 'g');
      template = template.replace(placeholder, value);
    }
    return template;
  }
}

export const promptProvider = new PromptProvider();
