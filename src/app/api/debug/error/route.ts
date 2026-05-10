export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  throw new Error("debug error — verifying Sentry capture");
}
