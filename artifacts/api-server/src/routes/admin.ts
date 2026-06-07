import { Router } from "express";
import { db } from "@workspace/db";
import { count, desc } from "drizzle-orm";
import { profilesTable, matchesTable, messagesTable, analyticsTable } from "@workspace/db/schema";
import { requireAdmin } from "../middlewares/requireAdmin";
import { requireAuth } from "../middlewares/authMiddleware";
import { sql } from "drizzle-orm";

const router = Router();

// Apply auth and admin checks to all routes
router.use(requireAuth);
router.use(requireAdmin as any);

router.get("/admin/stats", async (req, res) => {
  try {
    const [{ value: totalUsers }] = await db.select({ value: count() }).from(profilesTable);
    const [{ value: totalMatches }] = await db.select({ value: count() }).from(matchesTable);
    const [{ value: totalMessages }] = await db.select({ value: count() }).from(messagesTable);
    
    // Recent visits in the last 24 hours
    const yesterday = new Date(Date.now() - 24 * 60 * 60 * 1000);
    const [{ value: recentVisits }] = await db.select({ value: sql<number>`count(distinct ${analyticsTable.profileId})` })
      .from(analyticsTable)
      .where(sql`${analyticsTable.createdAt} >= ${yesterday} AND ${analyticsTable.profileId} IS NOT NULL`);

    res.json({
      totalUsers,
      totalMatches,
      totalMessages,
      recentVisits,
    });
  } catch (err) {
    req.log.error({ err }, "Failed to get admin stats");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/admin/users", async (req, res) => {
  try {
    const users = await db.select().from(profilesTable).orderBy(desc(profilesTable.createdAt));
    
    res.json(users.map(u => ({
      ...u,
      photos: u.photos ?? [],
      interests: u.interests ?? [],
      createdAt: u.createdAt.toISOString(),
      lastActiveAt: u.lastActiveAt?.toISOString() || null
    })));
  } catch (err) {
    req.log.error({ err }, "Failed to get admin users");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/admin/chats", async (req, res) => {
  try {
    const matches = await db.select().from(matchesTable).orderBy(desc(matchesTable.createdAt));
    // Usually, you might join with profiles to get details, but let's just return basic matches 
    // for now, matching the Match schema
    res.json(matches.map(m => ({
      ...m,
      profile: null, // Depending on UI needs, admin might want full profile
      matchedAt: m.createdAt.toISOString(),
      lastMessageAt: null
    })));
  } catch (err) {
    req.log.error({ err }, "Failed to get admin chats");
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
