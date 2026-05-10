import { getDb } from "@/db";
import { pings } from "@/db/schema";
import { features } from "@/env";
import { log } from "@/lib/log";
import { sql } from "drizzle-orm";
import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  const startedAt = Date.now();
  const result: Record<string, unknown> = {
    ok: true,
    ts: new Date().toISOString(),
    features,
  };

  if (features.db) {
    try {
      const db = getDb();
      await db.execute(sql`select 1`);
      const inserted = await db
        .insert(pings)
        .values({ source: "health", note: "ok" })
        .returning({ id: pings.id });
      result.db = { ok: true, lastInsertedId: inserted[0]?.id ?? null };
    } catch (err) {
      result.ok = false;
      result.db = { ok: false, error: (err as Error).message };
    }
  } else {
    result.db = { ok: false, reason: "DATABASE_URL not set" };
  }

  result.latencyMs = Date.now() - startedAt;
  log.info("health check", result);
  await log.flush();
  return NextResponse.json(result, { status: result.ok ? 200 : 503 });
}
