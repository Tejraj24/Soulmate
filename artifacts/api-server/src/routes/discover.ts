import { Router } from "express";
import { eq, ne, notInArray, and, gte, lte } from "drizzle-orm";
import { db, profilesTable, likesTable } from "@workspace/db";

const router = Router();

function computeCompatibility(myProfile: typeof profilesTable.$inferSelect, other: typeof profilesTable.$inferSelect): number {
  let score = 50;
  const myInterests = (myProfile.interests ?? []) as string[];
  const otherInterests = (other.interests ?? []) as string[];
  const shared = myInterests.filter(i => otherInterests.includes(i));
  if (myInterests.length > 0) {
    score += Math.round((shared.length / Math.max(myInterests.length, 1)) * 25);
  }
  if (myProfile.relationshipGoal && other.relationshipGoal && myProfile.relationshipGoal === other.relationshipGoal) {
    score += 15;
  }
  if (myProfile.lifestyle && other.lifestyle && myProfile.lifestyle === other.lifestyle) {
    score += 10;
  }
  return Math.min(99, score);
}

router.get("/discover", async (req, res) => {
  const firebaseUid = req.headers["x-firebase-uid"] as string;
  const limit = Math.min(parseInt(req.query.limit as string || "10"), 50);
  const ageMin = req.query.ageMin ? parseInt(req.query.ageMin as string) : undefined;
  const ageMax = req.query.ageMax ? parseInt(req.query.ageMax as string) : undefined;

  try {
    let myProfile: typeof profilesTable.$inferSelect | undefined;
    if (firebaseUid) {
      const [p] = await db.select().from(profilesTable).where(eq(profilesTable.firebaseUid, firebaseUid));
      myProfile = p;
    }

    const alreadyLiked = myProfile
      ? await db.select({ toProfileId: likesTable.toProfileId }).from(likesTable).where(eq(likesTable.fromProfileId, myProfile.id))
      : [];
    const excludeIds = [
      ...(myProfile ? [myProfile.id] : []),
      ...alreadyLiked.map(l => l.toProfileId),
    ];

    let conditions = excludeIds.length > 0
      ? [notInArray(profilesTable.id, excludeIds)]
      : [];

    if (ageMin !== undefined && !isNaN(ageMin)) conditions.push(gte(profilesTable.age, ageMin));
    if (ageMax !== undefined && !isNaN(ageMax)) conditions.push(lte(profilesTable.age, ageMax));

    const profiles = await db.select().from(profilesTable)
      .where(conditions.length > 0 ? and(...conditions) : undefined)
      .limit(limit);

    const result = profiles.map(p => ({
      ...p,
      photos: (p.photos ?? []) as string[],
      interests: (p.interests ?? []) as string[],
      createdAt: p.createdAt.toISOString(),
      compatibilityScore: myProfile ? computeCompatibility(myProfile, p) : Math.floor(Math.random() * 30) + 60,
    }));

    res.json(result);
  } catch (err) {
    req.log.error({ err }, "Failed to discover profiles");
    res.status(500).json({ error: "Internal server error" });
  }
});

export { computeCompatibility };
export default router;
