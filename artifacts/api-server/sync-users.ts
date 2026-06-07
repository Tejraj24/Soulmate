import { db } from "@workspace/db";
import { profilesTable } from "@workspace/db/schema";

async function main() {
  console.log("Syncing missing users...");
  try {
    await db.insert(profilesTable).values([
      {
        firebaseUid: "axgXmznx5YbT2TDaOYrQ5HN",
        displayName: "you",
        gender: "other",
        age: 18
      },
      {
        firebaseUid: "LaJQMpWugIhEHSwfTxFoh9v",
        displayName: "vishnun",
        gender: "other",
        age: 18
      }
    ]).onConflictDoNothing();
    console.log("Successfully synced users to PostgreSQL!");
  } catch (error) {
    console.error("Error syncing users:", error);
  }
  process.exit(0);
}

main();
