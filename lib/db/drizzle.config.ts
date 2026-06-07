import { defineConfig } from "drizzle-kit";
import path from "path";
import { config } from "dotenv";

// Load .env from the root workspace directory
config({ path: path.resolve(process.cwd(), "../../.env") });

const url = process.env.DATABASE_URL || (process.env.DB_HOST ? `postgresql://${process.env.DB_USER}:${process.env.DB_PASSWORD}@${process.env.DB_HOST}:${process.env.DB_PORT}/${process.env.DB_NAME}` : undefined);

if (!url) {
  throw new Error("DATABASE_URL or individual DB_* env variables must be set");
}

export default defineConfig({
  schema: "./src/schema/index.ts",
  dialect: "postgresql",
  dbCredentials: { url },
});
