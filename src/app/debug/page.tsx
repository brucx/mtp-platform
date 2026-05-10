import { features } from "@/env";

export const metadata = { title: "Debug — MTP", robots: { index: false, follow: false } };

export default function DebugPage() {
  return (
    <main style={{ fontFamily: "system-ui, sans-serif", padding: "2rem", maxWidth: 720 }}>
      <h1>MTP Platform — debug</h1>
      <p>
        Stack-verification page. Not linked from the public site; see{" "}
        <a href="/">the landing page</a> for what users see.
      </p>
      <ul>
        <li>
          Health check: <a href="/api/health">/api/health</a>
        </li>
        <li>
          Force a server log: <a href="/api/debug/log">/api/debug/log</a>
        </li>
        <li>
          Force a server error: <a href="/api/debug/error">/api/debug/error</a>
        </li>
      </ul>
      <h2>Feature flags (env-derived)</h2>
      <ul>
        <li>db: {String(features.db)}</li>
        <li>auth: {String(features.auth)}</li>
        <li>errors: {String(features.errors)}</li>
        <li>logs: {String(features.logs)}</li>
      </ul>
    </main>
  );
}
