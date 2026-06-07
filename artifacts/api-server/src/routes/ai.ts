import { Router } from "express";
import { eq } from "drizzle-orm";
import { db, profilesTable, matchesTable } from "@workspace/db";
import { computeCompatibility } from "./discover";

const router = Router();

router.post("/ai/icebreaker", async (req, res) => {
  const firebaseUid = req.headers["x-firebase-uid"] as string;
  if (!firebaseUid) { res.status(401).json({ error: "Unauthorized" }); return; }

  const { matchId } = req.body;

  try {
    const [myProfile] = await db.select().from(profilesTable).where(eq(profilesTable.firebaseUid, firebaseUid));
    if (!myProfile) { res.status(404).json({ error: "Profile not found" }); return; }

    let otherProfile: typeof profilesTable.$inferSelect | undefined;
    if (matchId) {
      const [match] = await db.select().from(matchesTable).where(eq(matchesTable.id, parseInt(matchId)));
      if (match) {
        const otherId = match.profile1Id === myProfile.id ? match.profile2Id : match.profile1Id;
        const [other] = await db.select().from(profilesTable).where(eq(profilesTable.id, otherId));
        otherProfile = other;
      }
    }

    const myInterests = (myProfile.interests ?? []) as string[];
    const otherInterests = otherProfile ? (otherProfile.interests ?? []) as string[] : [];
    const shared = myInterests.filter(i => otherInterests.includes(i));

    const suggestions: string[] = [];

    if (shared.length > 0) {
      suggestions.push(`I saw you're into ${shared[0]} too — what got you started with it?`);
    }
    if (otherProfile?.occupation) {
      suggestions.push(`As a ${otherProfile.occupation}, what's the most interesting part of your day?`);
    }
    if (otherProfile?.lifestyle) {
      suggestions.push(`Your ${otherProfile.lifestyle} lifestyle sounds amazing. What does a perfect weekend look like for you?`);
    }
    suggestions.push(`If you could travel anywhere tomorrow, where would you go and why?`);
    suggestions.push(`What's something you've been excited about lately that most people don't know about?`);
    suggestions.push(`What's your go-to activity when you want to completely unwind?`);

    res.json({ suggestions: suggestions.slice(0, 4) });
  } catch (err) {
    req.log.error({ err }, "Failed to generate icebreaker");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/ai/compatibility/:profileId", async (req, res) => {
  const firebaseUid = req.headers["x-firebase-uid"] as string;
  if (!firebaseUid) { res.status(401).json({ error: "Unauthorized" }); return; }
  const profileId = parseInt(req.params.profileId);
  if (isNaN(profileId)) { res.status(400).json({ error: "Invalid profileId" }); return; }

  try {
    const [myProfile] = await db.select().from(profilesTable).where(eq(profilesTable.firebaseUid, firebaseUid));
    if (!myProfile) { res.status(404).json({ error: "Profile not found" }); return; }

    const [otherProfile] = await db.select().from(profilesTable).where(eq(profilesTable.id, profileId));
    if (!otherProfile) { res.status(404).json({ error: "Profile not found" }); return; }

    const myInterests = (myProfile.interests ?? []) as string[];
    const otherInterests = (otherProfile.interests ?? []) as string[];
    const sharedInterests = myInterests.filter(i => otherInterests.includes(i));

    const interestsScore = myInterests.length > 0 ? Math.round((sharedInterests.length / Math.max(myInterests.length, 1)) * 100) : 50;
    const lifestyleScore = myProfile.lifestyle && otherProfile.lifestyle && myProfile.lifestyle === otherProfile.lifestyle ? 90 : 55;
    const goalsScore = myProfile.relationshipGoal && otherProfile.relationshipGoal && myProfile.relationshipGoal === otherProfile.relationshipGoal ? 95 : 50;
    const personalityScore = myProfile.personalityType && otherProfile.personalityType ? 70 : 60;

    const overall = Math.min(99, Math.round((interestsScore + lifestyleScore + goalsScore + personalityScore) / 4));

    const summaries = [
      `You and ${otherProfile.displayName} share ${sharedInterests.length > 0 ? `a love for ${sharedInterests.slice(0, 2).join(' and ')}` : 'complementary energies'}. Your connection could be something truly meaningful.`,
      `${otherProfile.displayName} matches your vibe on what matters most. The chemistry here is undeniable.`,
      `You two are aligned on life goals and values — the foundation of something lasting.`,
    ];

    res.json({
      score: overall,
      breakdown: {
        interests: interestsScore,
        lifestyle: lifestyleScore,
        goals: goalsScore,
        personality: personalityScore,
      },
      summary: summaries[Math.floor(Math.random() * summaries.length)],
      sharedInterests,
    });
  } catch (err) {
    req.log.error({ err }, "Failed to get compatibility");
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
