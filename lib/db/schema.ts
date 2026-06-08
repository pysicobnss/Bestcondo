import { pgTable, serial, text, timestamp } from "drizzle-orm/pg-core"

export const games = pgTable("games", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  link: text("link").notNull(),
  description: text("description"),
  imageUrl: text("image_url"),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
})

export type Game = typeof games.$inferSelect
