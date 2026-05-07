export interface IChatProvider {
  onMessage(callback: (message: string, chatId: string) => Promise<void>): void;
  sendMessage(chatId: string, text: string): Promise<void>;
  sendTyping(chatId: string): Promise<void>;
  start(): Promise<void>;
}
