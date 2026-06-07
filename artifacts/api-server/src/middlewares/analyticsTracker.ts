import { Request, Response, NextFunction } from "express";
import { db } from "@workspace/db";
import { eq } from "drizzle-orm";
import { profilesTable, analyticsTable } from "@workspace/db/schema";

export const analyticsTracker = async (req: Request, res: Response, next: NextFunction) => {
  // Capture start time if we want to log duration in the future
  next();

  // Fire-and-forget logging to not block the request
  (async () => {
    try {
      let profileId: number | null = null;

      // If user is logged in, find their profile ID and update lastActiveAt
      if (req.auth?.userId) {
        const [profile] = await db
          .select()
          .from(profilesTable)
          .where(eq(profilesTable.firebaseUid, req.auth.userId))
          .limit(1);

        if (profile) {
          profileId = profile.id;
          // Update last active
          await db
            .update(profilesTable)
            .set({ lastActiveAt: new Date() })
            .where(eq(profilesTable.id, profile.id));
        }
      }

      // Log the request to analytics table
      await db.insert(analyticsTable).values({
        path: req.path,
        method: req.method,
        profileId,
      });
    } catch (error) {
      console.error("Analytics tracking error:", error);
    }
  })();
};
