import fs from 'fs/promises';
import path from 'path';
import { IKnowledgeService } from './types.js';

export class KnowledgeService implements IKnowledgeService {
  private readonly filePath: string;
  private readonly DEFAULT_CONTENT = '# Knowledge Base\n\nAdd your knowledge here.';

  constructor() {
    this.filePath = path.join(process.cwd(), 'src', 'training', 'knowledge.md');
  }

  public async getMarkdown(): Promise<string> {
    try {
      return await fs.readFile(this.filePath, 'utf-8');
    } catch (err) {
      console.warn(`Knowledge file not found at ${this.filePath}, returning default.`);
      return this.DEFAULT_CONTENT;
    }
  }

  public async saveMarkdown(content: string): Promise<void> {
    try {
      await fs.writeFile(this.filePath, content, 'utf-8');
      console.log('Knowledge base updated successfully.');
    } catch (err) {
      console.error('Failed to save knowledge base:', err);
      throw new Error('Database write failure');
    }
  }
}
