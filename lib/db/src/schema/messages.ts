import { pgTable, serial, integer, text, timestamp } from "drizzle-orm/pg-core";
import { matchesTable } from "./matches";
import { profilesTable } from "./profiles";

export const messagesTable = pgTable("messages", {
  id: serial("id").primaryKey(),
  matchId: integer("match_id").notNull().references(() => matchesTable.id),
  senderProfileId: integer("sender_profile_id").notNull().references(() => profilesTable.id),
  content: text("content").notNull(),
  messageType: text("message_type").notNull().default("text"),
  readAt: timestamp("read_at"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export type Message = typeof messagesTable.$inferSelect;
