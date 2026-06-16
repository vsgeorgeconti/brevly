import type { FastifyPluginAsyncZod } from 'fastify-type-provider-zod'
import { db } from '../db/index.js'
import { links } from '../db/schema.js'
import { asc } from 'drizzle-orm'
import { r2 } from '../storage/r2.js'
import { PutObjectCommand } from '@aws-sdk/client-s3'

export const exportLinksRoute: FastifyPluginAsyncZod = async (app) => {
  app.get('/links/export', async (_, reply) => {
    const allLinks = await db
      .select()
      .from(links)
      .orderBy(asc(links.createdAt))

    const csvHeader = 'Original URL,Short URL,Access Count,Created At\n'
    const csvRows = allLinks.map(link =>
      `${link.originalUrl},${link.shortUrl},${link.accessCount},${link.createdAt.toISOString()}`
    ).join('\n')
    const csvContent = csvHeader + csvRows

    const fileName = `${crypto.randomUUID()}.csv`

    await r2.send(new PutObjectCommand({
      Bucket: process.env.CLOUDFLARE_BUCKET,
      Key: fileName,
      Body: csvContent,
      ContentType: 'text/csv',
    }))

    const fileUrl = `${process.env.CLOUDFLARE_PUBLIC_URL}/${fileName}`

    return reply.send({ url: fileUrl })
  })
}
