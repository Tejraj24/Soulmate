import { Router } from "express";
import { eq, or, desc } from "drizzle-orm";
import { db, profilesTable, likesTable, matchesTable, messagesTable } from "@workspace/db";

const router = Router();

router.get("/stats/me", async (req, res) => {
  const firebaseUid = req.headers["x-firebase-uid"] as string;
  if (!firebaseUid) { res.status(401).json({ error: "Unauthorized" }); return; }

  try {
    const [myProfile] = await db.select().from(profilesTable).where(eq(profilesTable.firebaseUid, firebaseUid));
    if (!myProfile) {
      res.json({ totalLikes: 0, totalMatches: 0, totalMessages: 0, profileViews: 0, superlikesLeft: 3, matchRate: 0 });
      return;
    }

    const likes = await db.select().from(likesTable).where(eq(likesTable.fromProfileId, myProfile.id));
    const likedMe = await db.select().from(likesTable).where(eq(likesTable.toProfileId, myProfile.id));
    const matches = await db.select().from(matchesTable).where(
      or(eq(matchesTable.profile1Id, myProfile.id), eq(matchesTable.profile2Id, myProfile.id))
    );
    const myMessages = await db.select().from(messagesTable).where(eq(messagesTable.senderProfileId, myProfile.id));

    const superlikesSent = likes.filter(l => l.action === "superlike").length;

    res.json({
      totalLikes: likes.filter(l => l.action !== "pass").length,
      totalMatches: matches.length,
      totalMessages: myMessages.length,
      profileViews: likedMe.length * 3,
      superlikesLeft: Math.max(0, 3 - superlikesSent),
      matchRate: likes.length > 0 ? Math.round((matches.length / likes.length) * 100) : 0,
    });
  } catch (err) {
    req.log.error({ err }, "Failed to get stats");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/stats/matches/recent", async (req, res) => {
  const firebaseUid = req.headers["x-firebase-uid"] as string;
  if (!firebaseUid) { res.status(401).json({ error: "Unauthorized" }); return; }

  try {
    const [myProfile] = await db.select().from(profilesTable).where(eq(profilesTable.firebaseUid, firebaseUid));
    if (!myProfile) { res.json([]); return; }

    const matches = await db.select().from(matchesTable).where(
      or(eq(matchesTable.profile1Id, myProfile.id), eq(matchesTable.profile2Id, myProfile.id))
    ).orderBy(desc(matchesTable.createdAt)).limit(5);

    const activities = await Promise.all(matches.map(async (match) => {
      const otherId = match.profile1Id === myProfile.id ? match.profile2Id : match.profile1Id;
      const [other] = await db.select().from(profilesTable).where(eq(profilesTable.id, otherId));
      const [lastMsg] = await db.select().from(messagesTable)
        .where(eq(messagesTable.matchId, match.id))
        .orderBy(desc(messagesTable.createdAt)).limit(1);

      return {
        id: match.id,
        type: lastMsg ? "new_message" : "new_match",
        profile: {
          ...other,
          photos: (other?.photos ?? []) as string[],
          interests: (other?.interests ?? []) as string[],
          createdAt: other?.createdAt.toISOString() ?? new Date().toISOString(),
        },
        message: lastMsg?.content ?? null,
        createdAt: match.createdAt.toISOString(),
      };
    }));

    res.json(activities);
  } catch (err) {
    req.log.error({ err }, "Failed to get recent matches");
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
