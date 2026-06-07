import { pgTable, serial, integer, text, timestamp, unique } from "drizzle-orm/pg-core";
import { profilesTable } from "./profiles";

export const likesTable = pgTable("likes", {
  id: serial("id").primaryKey(),
  fromProfileId: integer("from_profile_id").notNull().references(() => profilesTable.id),
  toProfileId: integer("to_profile_id").notNull().references(() => profilesTable.id),
  action: text("action").notNull(), // 'like' | 'pass' | 'superlike'
  createdAt: timestamp("created_at").notNull().defaultNow(),
}, (table) => [
  unique().on(table.fromProfileId, table.toProfileId),
]);

export type Like = typeof likesTable.$inferSelect;
