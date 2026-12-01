// Hand-built architecture diagrams: clean full-width layer bands, no horizontal
// sprawl, styled to match the site. Writes public/diagrams/<slug>-architecture.svg.
import { writeFile } from "node:fs/promises";

const W = 760;
const PAD = 1;
const GAP = 24;
const TOP = 2;
const LINE_H = 17;

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const bandHeight = ({ detail }) => {
  const lines = Array.isArray(detail) ? detail.length : 1;
  return 34 + lines * LINE_H + 10;
};

function band(y, index, b) {
  const { label, detail } = b;
  const lines = Array.isArray(detail) ? detail : [detail];
  const h = bandHeight(b);
  const detailSvg = lines
    .map((l, i) => `<text x="24" y="${y + 42 + i * LINE_H}" class="d">${esc(l)}</text>`)
    .join("");
  return `
  <g>
    <rect x="${PAD}" y="${y}" width="${W - PAD * 2}" height="${h}" rx="7" class="box"/>
    <text x="24" y="${y + 24}" class="n">${esc(String(index).padStart(2, "0"))}  ${esc(label)}</text>
    ${detailSvg}
  </g>`;
}

function arrow(y) {
  return `<path d="M${W / 2} ${y} L${W / 2} ${y + GAP}" class="edge" marker-end="url(#ah)"/>`;
}

function diagram(bands) {
  const H =
    TOP * 2 +
    bands.reduce((s, b) => s + bandHeight(b), 0) +
    (bands.length - 1) * GAP +
    4;
  let y = TOP;
  const parts = [];
  bands.forEach((b, i) => {
    parts.push(band(y, i + 1, b));
    y += bandHeight(b);
    if (i < bands.length - 1) {
      parts.push(arrow(y));
      y += GAP;
    }
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif">
  <defs>
    <marker id="ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M0 0 L10 5 L0 10 z" fill="#9a9a9a"/>
    </marker>
  </defs>
  <style>
    .box{fill:#fff;stroke:#e0e0e0;stroke-width:1}
    .n{fill:#242424;font-size:13.5px;font-weight:600;letter-spacing:.01em}
    .d{fill:#6b6b6b;font-size:12px}
    .edge{stroke:#9a9a9a;stroke-width:1.4;fill:none}
  </style>
${parts.join("\n")}
</svg>
`;
}

const diagrams = {
  "lead-management-system-architecture": [
    {
      label: "Ingestion — Go API",
      detail: [
        "Validate the envelope · authenticate the source · compute an idempotency key",
        "Return 202 Accepted with an event_id — no slow work on this path",
      ],
    },
    {
      label: "Durable acceptance — PostgreSQL (business truth)",
      detail: [
        "inbox_event + raw-payload reference + outbox_event committed in one transaction",
        "MongoDB holds the untouched provider payload alongside it",
      ],
    },
    {
      label: "Event log — Kafka",
      detail: [
        "Transactional outbox publisher drains committed rows → lead.received / normalized / assigned / scored",
        "At-least-once; per-partition order keyed by lead_id",
      ],
    },
    {
      label: "Consumers — separate groups",
      detail: [
        "Fast: routing, SLA timers, notifications (bounded work)",
        "Slow: enrichment, scoring, exports — worker pools, rate limits, retry topics, DLQ",
      ],
    },
    {
      label: "Read & analytics",
      detail: [
        "Analytics consumer → TimescaleDB (lag, latency, throughput, funnel)",
        "Go query API → Next.js operator UI, showing per-lead processing state",
      ],
    },
  ],
  "fiverr-seller-hub-architecture": [
    {
      label: "Frontend — web/ (static HTML/CSS/JS)",
      detail: [
        "No build step; talks only to our own /api/v1/* — it never holds a Fiverr token because none exists",
      ],
    },
    {
      label: "API — Go + Fiber",
      detail: ["auth · per-route rate limits · CORS · audit middleware on every mutating request"],
    },
    {
      label: "Domain layers — internal/",
      detail: [
        "auth (bcrypt, JWT, rotating refresh, Google OAuth) · analytics (source-labelled SQL) · notification",
        "marketplace: MarketplaceProvider interface; fiverr.Provider does ImportCSV / ImportManual + Normalizer",
        "ai: LLMClient → 8-stage safety pipeline → draft only, status pending_review",
      ],
    },
    {
      label: "Persistence & jobs",
      detail: [
        "PostgreSQL via pgx, plain SQL migrations applied on startup",
        "Redis + asynq → worker: process_import (CSV off the request path), send_email, refresh_analytics",
      ],
    },
    {
      label: "External",
      detail: [
        "Anthropic Messages API over HTTPS (MockClient when no key) — outbound only",
        "Any real Fiverr call returns ErrNotSupportedByProvider: there is no public Fiverr API",
      ],
    },
  ],
  "5pctclub-architecture": [
    {
      label: "Next.js App Router — one codebase",
      detail: ["Marketing site + learner app + admin console; server components keep the client bundle small"],
    },
    {
      label: "Route handlers — thin",
      detail: ["/api/v1/* and server components call into src/lib/*; never the other way around"],
    },
    {
      label: "Business logic — src/lib/ (modular monolith)",
      detail: [
        "learning/dashboard.ts composes Home server-side, degrading per section",
        "ai/: gateway (rate limit → context assembly → provider stream → usage log), AIProvider interface, EchoProvider dev impl",
        "admin/: RBAC matrix, per-request guard, withAudit() writes the audit row in the mutation's transaction",
      ],
    },
    {
      label: "Data — PostgreSQL via Prisma 6.x",
      detail: [
        "schema.prisma is the source of truth; progress, scores, subscriptions, audit are real columns",
        "prisma/content/ typed manifest seeds 78 lessons + 16 challenges idempotently",
      ],
    },
  ],
  "stepper-architecture": [
    {
      label: "Platform health stores",
      detail: [
        "Apple Health (HKStatisticsQuery) · Health Connect (aggregateGroupByPeriod)",
        "Totals come from the OS's own aggregation — never summed from raw samples in JS",
      ],
    },
    {
      label: "Services — HealthProvider interface + sync orchestrator",
      detail: [
        "HealthKitProvider / HealthConnectProvider behind one interface",
        "Sync resolves each sample's local calendar day ONCE, at sync time, and persists that string",
      ],
    },
    {
      label: "src/domain/ — pure, 83 tests",
      detail: [
        "dates.ts (local-day layer) · dedup.ts (pick one authoritative source) ",
        "calculations.ts (daily/weekly/monthly/yearly, streaks, MoM) · insights.ts (deterministic prose)",
      ],
    },
    {
      label: "Storage & presentation",
      detail: [
        "SQLite (activity, goals, settings) — offline-first, nothing leaves the device",
        "hooks/ feed 20 screens; native WidgetKit (iOS) and RemoteViews (Android) widgets read the same store",
      ],
    },
  ],
};

for (const [name, bands] of Object.entries(diagrams)) {
  const svg = diagram(bands);
  await writeFile(`public/diagrams/${name}.svg`, svg);
  console.log(`  ${name}.svg  (${(svg.length / 1024).toFixed(1)} KB, ${bands.length} bands)`);
}
