import { Request, Response, NextFunction } from "express";
import { db } from "@workspace/db";
import { eq } from "drizzle-orm";
import { profilesTable } from "@workspace/db/schema";
import { adminAuth } from "../lib/firebase";

const ADMIN_EMAIL = "tejraj487@gmail.com";

export const requireAdmin = async (req: Request, res: Response, next: NextFunction) => {
  const firebaseUid = req.auth?.userId;
  
  if (!firebaseUid) {
    res.status(401).json({ error: "Unauthorized: Missing auth token" });
    return;
  }

  try {
    const [profile] = await db
      .select()
      .from(profilesTable)
      .where(eq(profilesTable.firebaseUid, firebaseUid))
      .limit(1);

    if (profile?.isAdmin) {
      next();
      return;
    }

    // Check Firebase Auth to see if the user's email matches the admin email
    // @ts-ignore
    const userEmail = req.auth?.email;
    if (userEmail === ADMIN_EMAIL) {
      // Auto-promote them
      if (profile) {
        await db.update(profilesTable)
          .set({ isAdmin: true })
          .where(eq(profilesTable.id, profile.id));
      } else {
        // They haven't created a profile yet, let's create a minimal admin profile
        await db.insert(profilesTable).values({
          firebaseUid: firebaseUid,
          displayName: "Admin",
          gender: "other",
          age: 18,
          isAdmin: true
        });
      }
      next();
      return;
    }

    res.status(403).json({ error: "Forbidden: Admin access required" });
  } catch (error) {
    req.log.error({ error }, "Error checking admin status");
    res.status(500).json({ error: "Internal server error" });
  }
};
