import Fastify from 'fastify';
import cors from '@fastify/cors';
import dotenv from 'dotenv';
import { TelegramProvider } from './telegram/TelegramProvider.js';
import { LMStudioProvider } from './llm/LMStudioProvider.js';
import { KnowledgeService } from './training/KnowledgeService.js';
import { ChatBot } from './ChatBot.js';
import { trainingRoutes } from './training/index.js';

dotenv.config();

async function bootstrap() {
  const app = Fastify({ logger: true });
  app.register(cors, { origin: '*' });

  try {
    const telegramToken = process.env.TELEGRAM_BOT_TOKEN;
    if (!telegramToken) throw new Error('TELEGRAM_BOT_TOKEN is required in .env');

    // 1. Core Services
    const knowledgeService = new KnowledgeService();
    const llmService = new LMStudioProvider(process.env.LM_STUDIO_URL);
    const telegramProvider = new TelegramProvider(telegramToken);

    // 2. Chat Bot Orchestrator
    const chatBot = new ChatBot(telegramProvider, llmService, knowledgeService);
    await chatBot.start();

    // 3. API Routes
    await trainingRoutes(app, knowledgeService);

    // 4. Listen
    const port = Number(process.env.PORT) || 3000;
    await app.listen({ port, host: '0.0.0.0' });
    console.log(`Server running at http://localhost:${port}`);
  } catch (error) {
    console.error('Bootstrap failed:', error);
    process.exit(1);
  }
}

bootstrap();
