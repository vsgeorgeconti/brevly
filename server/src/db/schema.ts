import { pgTable, text, integer, timestamp, index } from 'drizzle-orm/pg-core'
export const links = pgTable('links', {
  id: text('id').primaryKey(),
  originalUrl: text('original_url').notNull(),
  shortUrl: text('short_url').notNull().unique(),
  accessCount: integer('access_count').notNull().default(0),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
}, (table) => [
  index('links_created_at_idx').on(table.createdAt),
])
