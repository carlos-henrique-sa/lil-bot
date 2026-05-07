const API_BASE_URL = 'http://localhost:3000/api';

export class KnowledgeService {
  static async fetchKnowledge(): Promise<string> {
    const response = await fetch(`${API_BASE_URL}/knowledge`);
    if (!response.ok) throw new Error('Fetch failed');
    const data = await response.json();
    return data.content;
  }

  static async saveKnowledge(content: string): Promise<void> {
    const response = await fetch(`${API_BASE_URL}/knowledge`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ content }),
    });
    if (!response.ok) throw new Error('Save failed');
  }
}
