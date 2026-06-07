import { pgTable, serial, integer, text, timestamp } from "drizzle-orm/pg-core";
import { profilesTable } from "./profiles";

export const analyticsTable = pgTable("analytics", {
  id: serial("id").primaryKey(),
  path: text("path").notNull(),
  method: text("method").notNull(),
  profileId: integer("profile_id").references(() => profilesTable.id),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export type Analytics = typeof analyticsTable.$inferSelect;
export type InsertAnalytics = typeof analyticsTable.$inferInsert;
