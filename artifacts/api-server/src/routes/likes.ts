import { Router } from "express";
import { eq, and } from "drizzle-orm";
import { db, profilesTable, likesTable, matchesTable } from "@workspace/db";
import { CreateLikeBody } from "@workspace/api-zod";

const router = Router();

router.post("/likes", async (req, res) => {
  const firebaseUid = req.headers["x-firebase-uid"] as string;
  if (!firebaseUid) { res.status(401).json({ error: "Unauthorized" }); return; }

  const parsed = CreateLikeBody.safeParse(req.body);
  if (!parsed.success) { res.status(400).json({ error: parsed.error.message }); return; }
  const { targetProfileId, action } = parsed.data;

  try {
    const [myProfile] = await db.select().from(profilesTable).where(eq(profilesTable.firebaseUid, firebaseUid));
    if (!myProfile) { res.status(404).json({ error: "Profile not found" }); return; }

    await db.insert(likesTable).values({
      fromProfileId: myProfile.id,
      toProfileId: targetProfileId,
      action,
    }).onConflictDoNothing();

    if (action === "pass") {
      res.json({ success: true, isMatch: false, matchId: null });
      return;
    }

    const [theyLikedMe] = await db.select().from(likesTable).where(
      and(
        eq(likesTable.fromProfileId, targetProfileId),
        eq(likesTable.toProfileId, myProfile.id),
      )
    );

    if (theyLikedMe && theyLikedMe.action !== "pass") {
      const existingMatch = await db.select().from(matchesTable).where(
        and(
          eq(matchesTable.profile1Id, Math.min(myProfile.id, targetProfileId)),
          eq(matchesTable.profile2Id, Math.max(myProfile.id, targetProfileId)),
        )
      );
      if (existingMatch.length > 0) {
        res.json({ success: true, isMatch: true, matchId: existingMatch[0].id });
        return;
      }
      const [match] = await db.insert(matchesTable).values({
        profile1Id: Math.min(myProfile.id, targetProfileId),
        profile2Id: Math.max(myProfile.id, targetProfileId),
      }).returning();
      res.json({ success: true, isMatch: true, matchId: match.id });
    } else {
      res.json({ success: true, isMatch: false, matchId: null });
    }
  } catch (err) {
    req.log.error({ err }, "Failed to create like");
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
