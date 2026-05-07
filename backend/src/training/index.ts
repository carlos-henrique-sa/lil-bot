import { FastifyInstance } from 'fastify';
import { IKnowledgeService } from './types.js';

export async function trainingRoutes(app: FastifyInstance, knowledgeService: IKnowledgeService) {
  // Get the entire knowledge base
  app.get('/api/knowledge', async () => {
    const content = await knowledgeService.getMarkdown();
    return { content };
  });

  // Save the entire knowledge base
  app.post('/api/knowledge', async (request, reply) => {
    const { content } = request.body as any;
    if (content === undefined) {
      reply.code(400).send({ error: 'content required' });
      return;
    }
    await knowledgeService.saveMarkdown(content);
    reply.code(200).send({ status: 'saved' });
  });
}
