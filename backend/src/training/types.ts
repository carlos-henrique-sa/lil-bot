export interface IKnowledgeService {
  getMarkdown(): Promise<string>;
  saveMarkdown(content: string): Promise<void>;
}
