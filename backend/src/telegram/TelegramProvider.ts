import { Telegraf } from 'telegraf';
import { IChatProvider } from './types.js';

export class TelegramProvider implements IChatProvider {
  private bot: Telegraf;

  constructor(token: string) {
    this.bot = new Telegraf(token);
  }

  onMessage(callback: (message: string, chatId: string) => Promise<void>) {
    this.bot.on('text', async (ctx) => {
      await callback(ctx.message.text, ctx.chat.id.toString());
    });
  }

  async sendMessage(chatId: string, text: string) {
    await this.bot.telegram.sendMessage(chatId, text);
  }

  async sendTyping(chatId: string) {
    await this.bot.telegram.sendChatAction(chatId, 'typing');
  }

  async start() {
    this.bot.launch();
    console.log('Telegram bot started');
  }
}
