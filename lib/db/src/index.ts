import { drizzle } from "drizzle-orm/node-postgres";
import pg from "pg";
import * as schema from "./schema";
import { config } from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load .env from the root workspace directory
config({ path: path.resolve(__dirname, "../../../.env") });

const { Pool } = pg;

const url = process.env.DATABASE_URL || (process.env.DB_HOST ? `postgresql://${process.env.DB_USER}:${process.env.DB_PASSWORD}@${process.env.DB_HOST}:${process.env.DB_PORT}/${process.env.DB_NAME}` : undefined);

if (!url) {
  throw new Error(
    "DATABASE_URL or individual DB_* env variables must be set. Did you forget to provision a database?",
  );
}

export const pool = new Pool({ connectionString: url });

pool.connect()
  .then(() => console.log("PostgreSQL Connected"))
  .catch((err: any) => console.error("Connection Error:", err.message));

export const db = drizzle(pool, { schema });

export * from "./schema";
