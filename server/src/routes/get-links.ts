import type { FastifyPluginAsyncZod } from 'fastify-type-provider-zod'
import { db } from '../db/index.js'
import { links } from '../db/schema.js'
import { asc } from 'drizzle-orm'

export const getLinksRoute: FastifyPluginAsyncZod = async (app) => {
    app.get('/links', async (request, reply) => {
        const allLinks = await db.select().from(links).orderBy(asc(links.createdAt))
        return reply.send({ links: allLinks })
    })
}