import { log } from "@/lib/log";
import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  log.info("debug log emitted", { reason: "manual debug ping" });
  await log.flush();
  return NextResponse.json({ ok: true });
}
