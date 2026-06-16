import { z } from 'zod'
import type { FastifyPluginAsyncZod } from 'fastify-type-provider-zod'
import { db } from '../db/index.js'
import { links } from '../db/schema.js'
import { eq, sql } from 'drizzle-orm'

export const incrementAccessRoute: FastifyPluginAsyncZod = async (app) => {
  app.patch('/links/:id/access', {
    schema: {
      params: z.object({
        id: z.string(),
      }),
    },
  }, async (request, reply) => {
    const { id } = request.params

    const [link] = await db
      .update(links)
      .set({ accessCount: sql`${links.accessCount} + 1` })
      .where(eq(links.id, id))
      .returning()

    if (!link) {
      return reply.status(404).send({ message: 'Link not found' })
    }

    return reply.send({ link })
  })
}
