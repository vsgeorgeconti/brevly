import { z } from 'zod'
import type { FastifyPluginAsyncZod } from 'fastify-type-provider-zod'
import { db } from '../db/index.js'
import { links } from '../db/schema.js'
import { eq } from 'drizzle-orm'

export const getOriginalUrlRoute: FastifyPluginAsyncZod = async (app) => {
  app.get('/links/:shortUrl', {
    schema: {
      params: z.object({
        shortUrl: z.string(),
      }),
    },
  }, async (request, reply) => {
    const { shortUrl } = request.params

    const [link] = await db
      .select()
      .from(links)
      .where(eq(links.shortUrl, shortUrl))
      .limit(1)

    if (!link) {
      return reply.status(404).send({ message: 'Link not found' })
    }

    return reply.send({ link })
  })
}
