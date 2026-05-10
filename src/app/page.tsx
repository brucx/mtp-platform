const EARLY_ACCESS_HREF =
  "mailto:us@mtpark.ai?subject=Agent%20Receipts%20%E2%80%94%20early%20access";
const DESIGN_PARTNER_HREF =
  "mailto:us@mtpark.ai?subject=Agent%20Receipts%20%E2%80%94%20design%20partner";

export default function HomePage() {
  return (
    <main>
      <p className="eyebrow">Coming soon · Early access</p>

      <h1>Receipts for what your AI agent actually did.</h1>

      <p className="subhead">
        Verifiable, end-user-visible audit logs for the consequential actions your agent takes on
        someone&apos;s behalf. One SDK call, one signed receipt, one timeline your users can open
        and verify.
      </p>

      <p>
        <a className="cta" href={EARLY_ACCESS_HREF}>
          Get early access →
        </a>
      </p>

      <h2>Why now</h2>
      <p>
        Action-taking AI agents are crossing into production — sending email, making payments,
        posting on someone&apos;s behalf, updating CRMs, filing tickets. End-users want to know what
        their agent actually did. Developers want a clean way to show them, without rebuilding audit
        plumbing for every new product.
      </p>
      <p>
        We&apos;re building the missing primitive: a signed, hosted action log that an end-user can
        open and verify in a browser. No new dashboard for you to build.
      </p>

      <h2>What we&apos;re building (v1)</h2>
      <ul>
        <li>
          <strong>One SDK call per consequential action</strong> —{" "}
          <code>receipts.record(&#123; actor, intent, parties, evidence &#125;)</code>. TypeScript
          and Python.
        </li>
        <li>
          <strong>Hosted, end-user-shareable timeline</strong> — sender, recipient, intent,
          evidence, signed payload. Verifiable in any browser.
        </li>
        <li>
          <strong>Webhooks + replay API</strong> — pipe receipts into your own support, finance, and
          BI tooling.
        </li>
      </ul>

      <h2>Who it&apos;s for</h2>
      <p>
        Developers shipping agentic products that take real-world actions on a user&apos;s behalf —
        inbox/calendar managers, shopping &amp; booking concierges, vertical CRM/workflow agents,
        in-house SaaS agents. If your agent does something consequential and you&apos;d like a
        clean, end-user-facing audit story, this is for you.
      </p>

      <h2>What it isn&apos;t</h2>
      <p>
        We&apos;re not an LLM observability tool, a policy engine, a wallet, or a workflow editor.
        We record what your agent did, signed and shareable. That&apos;s the wedge.
      </p>

      <p style={{ marginTop: "2.5rem" }}>
        Questions, design-partner interest, or want to see the spec?{" "}
        <a href={DESIGN_PARTNER_HREF}>us@mtpark.ai</a>
      </p>

      <footer>MTP · Building Agent Receipts · 2026</footer>
    </main>
  );
}
