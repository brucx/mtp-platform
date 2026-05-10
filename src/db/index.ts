import "server-only";
import { env, features } from "@/env";
import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import * as schema from "./schema";

let _db: ReturnType<typeof drizzle<typeof schema>> | null = null;

export function getDb() {
  if (!features.db) {
    throw new Error("DATABASE_URL is not set — DB feature is disabled.");
  }
  if (!_db) {
    const sql = neon(env.DATABASE_URL!);
    _db = drizzle(sql, { schema });
  }
  return _db;
}

export { schema };
