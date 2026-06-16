import { z } from 'zod'
import type { FastifyPluginAsyncZod } from 'fastify-type-provider-zod'
import { db } from '../db/index.js'
import { links } from '../db/schema.js'
import { eq } from 'drizzle-orm'

export const deleteLinkRoute: FastifyPluginAsyncZod = async (app) => {
  app.delete('/links/:id', {
    schema: {
      params: z.object({
        id: z.string(),
      }),
    },
  }, async (request, reply) => {
    const { id } = request.params

    const [deleted] = await db.delete(links)
      .where(eq(links.id, id))
      .returning()

    if (!deleted) {
      return reply.status(404).send({ message: 'Link not found' })
    }

    return reply.status(204).send()
  })
}
