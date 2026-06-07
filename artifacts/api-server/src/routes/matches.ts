import { Router } from "express";
import { eq, or, and, desc } from "drizzle-orm";
import { db, profilesTable, matchesTable, messagesTable, likesTable } from "@workspace/db";
import { computeCompatibility } from "./discover";

const router = Router();

async function buildMatchResponse(match: typeof matchesTable.$inferSelect, myProfileId: number) {
  const otherProfileId = match.profile1Id === myProfileId ? match.profile2Id : match.profile1Id;
  const [otherProfile] = await db.select().from(profilesTable).where(eq(profilesTable.id, otherProfileId));

  const lastMessages = await db.select().from(messagesTable)
    .where(eq(messagesTable.matchId, match.id))
    .orderBy(desc(messagesTable.createdAt))
    .limit(1);

  const unreadMessages = await db.select().from(messagesTable)
    .where(
      and(
        eq(messagesTable.matchId, match.id),
        eq(messagesTable.senderProfileId, otherProfileId),
      )
    );

  const [myProfile] = await db.select().from(profilesTable).where(eq(profilesTable.id, myProfileId));
  const compatScore = myProfile && otherProfile ? computeCompatibility(myProfile, otherProfile) : null;

  return {
    id: match.id,
    profile: {
      ...otherProfile,
      photos: (otherProfile?.photos ?? []) as string[],
      interests: (otherProfile?.interests ?? []) as string[],
      createdAt: otherProfile?.createdAt.toISOString() ?? new Date().toISOString(),
    },
    lastMessage: lastMessages[0]?.content ?? null,
    lastMessageAt: lastMessages[0]?.createdAt.toISOString() ?? null,
    unreadCount: unreadMessages.filter(m => !m.readAt).length,
    matchedAt: match.createdAt.toISOString(),
    compatibilityScore: compatScore,
  };
}

router.get("/matches", async (req, res) => {
  const firebaseUid = req.headers["x-firebase-uid"] as string;
  if (!firebaseUid) { res.status(401).json({ error: "Unauthorized" }); return; }

  try {
    const [myProfile] = await db.select().from(profilesTable).where(eq(profilesTable.firebaseUid, firebaseUid));
    if (!myProfile) { res.json([]); return; }

    const matches = await db.select().from(matchesTable).where(
      or(eq(matchesTable.profile1Id, myProfile.id), eq(matchesTable.profile2Id, myProfile.id))
    ).orderBy(desc(matchesTable.createdAt));

    const result = await Promise.all(matches.map(m => buildMatchResponse(m, myProfile.id)));
    res.json(result);
  } catch (err) {
    req.log.error({ err }, "Failed to get matches");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/matches/:id", async (req, res) => {
  const id = parseInt(req.params.id);
  if (isNaN(id)) { res.status(400).json({ error: "Invalid id" }); return; }
  const firebaseUid = req.headers["x-firebase-uid"] as string;
  if (!firebaseUid) { res.status(401).json({ error: "Unauthorized" }); return; }

  try {
    const [myProfile] = await db.select().from(profilesTable).where(eq(profilesTable.firebaseUid, firebaseUid));
    if (!myProfile) { res.status(404).json({ error: "Profile not found" }); return; }

    const [match] = await db.select().from(matchesTable).where(eq(matchesTable.id, id));
    if (!match) { res.status(404).json({ error: "Match not found" }); return; }

    const result = await buildMatchResponse(match, myProfile.id);
    res.json(result);
  } catch (err) {
    req.log.error({ err }, "Failed to get match" );
    res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/matches/:id/messages", async (req, res) => {
  const id = parseInt(req.params.id);
  if (isNaN(id)) { res.status(400).json({ error: "Invalid id" }); return; }

  try {
    const messages = await db.select().from(messagesTable)
      .where(eq(messagesTable.matchId, id))
      .orderBy(desc(messagesTable.createdAt))
      .limit(50);

    res.json(messages.reverse().map(m => ({
      ...m,
      readAt: m.readAt?.toISOString() ?? null,
      createdAt: m.createdAt.toISOString(),
    })));
  } catch (err) {
    req.log.error({ err }, "Failed to get messages");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.post("/matches/:id/messages", async (req, res) => {
  const id = parseInt(req.params.id);
  if (isNaN(id)) { res.status(400).json({ error: "Invalid id" }); return; }
  const firebaseUid = req.headers["x-firebase-uid"] as string;
  if (!firebaseUid) { res.status(401).json({ error: "Unauthorized" }); return; }

  try {
    const [myProfile] = await db.select().from(profilesTable).where(eq(profilesTable.firebaseUid, firebaseUid));
    if (!myProfile) { res.status(404).json({ error: "Profile not found" }); return; }

    const { content, messageType } = req.body;
    if (!content) { res.status(400).json({ error: "Content required" }); return; }

    const [message] = await db.insert(messagesTable).values({
      matchId: id,
      senderProfileId: myProfile.id,
      content,
      messageType: messageType ?? "text",
    }).returning();

    res.status(201).json({
      ...message,
      readAt: message.readAt?.toISOString() ?? null,
      createdAt: message.createdAt.toISOString(),
    });
  } catch (err) {
    req.log.error({ err }, "Failed to send message");
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
