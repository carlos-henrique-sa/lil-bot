import { IChatProvider } from './telegram/types.js';
import { ILLMService } from './llm/types.js';
import { IKnowledgeService } from './training/types.js';

/**
 * Orchestrator class for the AI Chat Bot.
 * Coordinates between Chat platforms, AI models, and Knowledge bases.
 */
export class ChatBot {

  constructor(
    private chatProvider: IChatProvider,
    private llmService: ILLMService,
    private knowledgeService: IKnowledgeService
  ) { }

  public async start() {
    this.chatProvider.onMessage(async (message, chatId) => {
      await this.handleUserMessage(message, chatId);
    });

    await this.chatProvider.start();
  }

  private async handleUserMessage(message: string, chatId: string): Promise<void> {
    console.log(`Processing message from ${chatId}: "${message}"`);

    await this.chatProvider.sendTyping(chatId);

    const context = await this.knowledgeService.getMarkdown();
    const isDomainRelated = await this.llmService.isWithinDomain(message, context);

    const response = isDomainRelated
      ? await this.llmService.generateResponse(message, context)
      : "I'm sorry, I cannot answer that question because it is not within my knowledge base.";

    await this.chatProvider.sendMessage(chatId, response);
  }
}
