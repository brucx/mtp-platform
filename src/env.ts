import { z } from "zod";

const schema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  DATABASE_URL: z.string().url().optional(),
  CLERK_SECRET_KEY: z.string().optional(),
  NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY: z.string().optional(),
  SENTRY_DSN: z.string().url().optional(),
  NEXT_PUBLIC_SENTRY_DSN: z.string().url().optional(),
  AXIOM_TOKEN: z.string().optional(),
  AXIOM_DATASET: z.string().default("mtp-platform"),
  AXIOM_ORG_ID: z.string().optional(),
});

export const env = schema.parse(process.env);

export const features = {
  db: Boolean(env.DATABASE_URL),
  auth: Boolean(env.CLERK_SECRET_KEY && env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY),
  errors: Boolean(env.SENTRY_DSN || env.NEXT_PUBLIC_SENTRY_DSN),
  logs: Boolean(env.AXIOM_TOKEN),
};
