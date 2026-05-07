import { ILLMService } from './types.js';

export class LMStudioProvider implements ILLMService {
  constructor(private readonly apiUrl: string = 'http://localhost:1234/v1/chat/completions') {}

  async isWithinDomain(query: string, context: string): Promise<boolean> {
    try {
      const result = await this.callAI([
        { 
          role: 'system', 
          content: "Respond 'True' if the context can answer the question, else 'False'." 
        },
        { role: 'user', content: `Context: ${context}\nQuestion: ${query}` }
      ], 0, 5);
      return result.toLowerCase().includes('true');
    } catch {
      return false;
    }
  }

  async generateResponse(query: string, context: string): Promise<string> {
    try {
      return await this.callAI([
        { role: 'system', content: `Answer only using this context: ${context}` },
        { role: 'user', content: query }
      ]);
    } catch {
      return "I encountered an error.";
    }
  }

  private async callAI(messages: any[], temperature = 0.7, max_tokens = -1): Promise<string> {
    const res = await fetch(this.apiUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ messages, temperature, max_tokens, stream: false })
    });
    const data = await res.json() as any;
    return data.choices[0].message.content.trim();
  }
}
