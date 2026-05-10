import { pgTable, serial, text, timestamp } from "drizzle-orm/pg-core";

export const pings = pgTable("pings", {
  id: serial("id").primaryKey(),
  source: text("source").notNull(),
  note: text("note"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export type Ping = typeof pings.$inferSelect;
export type NewPing = typeof pings.$inferInsert;
