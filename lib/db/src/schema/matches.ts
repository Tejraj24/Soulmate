import { pgTable, serial, integer, timestamp } from "drizzle-orm/pg-core";
import { profilesTable } from "./profiles";

export const matchesTable = pgTable("matches", {
  id: serial("id").primaryKey(),
  profile1Id: integer("profile1_id").notNull().references(() => profilesTable.id),
  profile2Id: integer("profile2_id").notNull().references(() => profilesTable.id),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export type Match = typeof matchesTable.$inferSelect;
