export interface ILLMService {
  isWithinDomain(query: string, context: string): Promise<boolean>;
  generateResponse(query: string, context: string): Promise<string>;
}
