import { Router } from "express";
import { eq } from "drizzle-orm";
import { db, profilesTable } from "@workspace/db";
import { UpsertProfileBody } from "@workspace/api-zod";
import { logger } from "../lib/logger";

const router = Router();

router.get("/profiles/me", async (req, res) => {
  const firebaseUid = req.headers["x-firebase-uid"] as string;
  if (!firebaseUid) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }
  try {
    const [profile] = await db.select().from(profilesTable).where(eq(profilesTable.firebaseUid, firebaseUid));
    if (!profile) {
      res.status(404).json({ error: "Profile not found" });
      return;
    }
    res.json({
      ...profile,
      photos: profile.photos ?? [],
      interests: profile.interests ?? [],
      createdAt: profile.createdAt.toISOString(),
    });
  } catch (err) {
    req.log.error({ err }, "Failed to get profile");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.put("/profiles/me", async (req, res) => {
  const firebaseUid = req.headers["x-firebase-uid"] as string;
  if (!firebaseUid) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }
  const parsed = UpsertProfileBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }
  const data = parsed.data;
  try {
    const existing = await db.select().from(profilesTable).where(eq(profilesTable.firebaseUid, firebaseUid));
    let profile;
    if (existing.length === 0) {
      const [created] = await db.insert(profilesTable).values({
        firebaseUid,
        displayName: data.displayName,
        age: data.age,
        gender: data.gender,
        bio: data.bio,
        photos: data.photos ?? [],
        interests: data.interests ?? [],
        personalityType: data.personalityType ?? null,
        relationshipGoal: data.relationshipGoal,
        lifestyle: data.lifestyle ?? null,
        occupation: data.occupation ?? null,
        location: data.location ?? null,
      }).returning();
      profile = created;
    } else {
      const [updated] = await db.update(profilesTable).set({
        displayName: data.displayName,
        age: data.age,
        gender: data.gender,
        bio: data.bio,
        photos: data.photos ?? [],
        interests: data.interests ?? [],
        personalityType: data.personalityType ?? null,
        relationshipGoal: data.relationshipGoal,
        lifestyle: data.lifestyle ?? null,
        occupation: data.occupation ?? null,
        location: data.location ?? null,
        updatedAt: new Date(),
      }).where(eq(profilesTable.firebaseUid, firebaseUid)).returning();
      profile = updated;
    }
    res.json({
      ...profile,
      photos: profile.photos ?? [],
      interests: profile.interests ?? [],
      createdAt: profile.createdAt.toISOString(),
    });
  } catch (err) {
    req.log.error({ err }, "Failed to upsert profile");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/profiles/:id", async (req, res) => {
  const id = parseInt(req.params.id);
  if (isNaN(id)) { res.status(400).json({ error: "Invalid id" }); return; }
  try {
    const [profile] = await db.select().from(profilesTable).where(eq(profilesTable.id, id));
    if (!profile) { res.status(404).json({ error: "Not found" }); return; }
    res.json({
      ...profile,
      photos: profile.photos ?? [],
      interests: profile.interests ?? [],
      createdAt: profile.createdAt.toISOString(),
    });
  } catch (err) {
    req.log.error({ err }, "Failed to get profile by id");
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
