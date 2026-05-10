import "server-only";
import { env, features } from "@/env";

type Level = "debug" | "info" | "warn" | "error";
type Fields = Record<string, unknown>;

interface AxiomEvent extends Fields {
  _time: string;
  level: Level;
  msg: string;
}

const queue: AxiomEvent[] = [];
let flushTimer: ReturnType<typeof setTimeout> | null = null;

async function flush(): Promise<void> {
  if (queue.length === 0 || !features.logs) return;
  const batch = queue.splice(0, queue.length);
  const url = `https://api.axiom.co/v1/datasets/${encodeURIComponent(env.AXIOM_DATASET)}/ingest`;
  try {
    await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/x-ndjson",
        Authorization: `Bearer ${env.AXIOM_TOKEN}`,
        ...(env.AXIOM_ORG_ID ? { "X-Axiom-Org-Id": env.AXIOM_ORG_ID } : {}),
      },
      body: batch.map((e) => JSON.stringify(e)).join("\n"),
    });
  } catch (err) {
    console.error("[log] axiom flush failed", err);
  }
}

function schedule(): void {
  if (flushTimer) return;
  flushTimer = setTimeout(() => {
    flushTimer = null;
    void flush();
  }, 200);
}

function emit(level: Level, msg: string, fields?: Fields): void {
  const event: AxiomEvent = {
    _time: new Date().toISOString(),
    level,
    msg,
    env: env.NODE_ENV,
    ...fields,
  };
  const line = JSON.stringify(event);
  if (level === "error") console.error(line);
  else if (level === "warn") console.warn(line);
  else console.log(line);
  if (features.logs) {
    queue.push(event);
    schedule();
  }
}

export const log = {
  debug: (msg: string, fields?: Fields) => emit("debug", msg, fields),
  info: (msg: string, fields?: Fields) => emit("info", msg, fields),
  warn: (msg: string, fields?: Fields) => emit("warn", msg, fields),
  error: (msg: string, fields?: Fields) => emit("error", msg, fields),
  flush,
};
