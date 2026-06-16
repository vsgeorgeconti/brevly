import { z } from 'zod'
import type { FastifyPluginAsyncZod } from 'fastify-type-provider-zod'
import { db } from '../db/index.js'
import { links } from '../db/schema.js'
import { eq } from 'drizzle-orm'

export const createLinkRoute: FastifyPluginAsyncZod = async (app) => {
  app.post('/links', {
    schema: {
      body: z.object({
        originalUrl: z.string().url(),
        shortUrl: z.string().min(3).regex(/^[a-zA-Z0-9-]+$/),
      }),
    },
  }, async (request, reply) => {
    const { originalUrl, shortUrl } = request.body

    const [existing] = await db
      .select()
      .from(links)
      .where(eq(links.shortUrl, shortUrl))
      .limit(1)

    if (existing) {
      return reply.status(409).send({ message: 'Short URL already exists' })
    }

    const [link] = await db.insert(links).values({
      id: crypto.randomUUID(),
      originalUrl,
      shortUrl,
    }).returning()

    return reply.status(201).send({ link })
  })
}
