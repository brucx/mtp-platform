import { features } from "@/env";
import { clerkMiddleware } from "@clerk/nextjs/server";
import { type NextRequest, NextResponse } from "next/server";

const passthrough = (_req: NextRequest) => NextResponse.next();

export default features.auth ? clerkMiddleware() : passthrough;

export const config = {
  matcher: ["/((?!_next|.*\\..*).*)", "/(api|trpc)(.*)"],
};
