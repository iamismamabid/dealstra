import React from "react";
import {
  Activity,
  Bot,
  CheckCircle2,
  FileText,
  GitBranch,
  Lock,
  Mail,
  MessageSquare,
  Play,
  ShieldCheck,
  Sparkles,
  Terminal,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { MockupType } from "@/types/deal";

interface DealMockupProps {
  type: MockupType;
  name: string;
  accentHex?: string;
  size?: "card" | "hero" | "detail";
  view?: "overview" | "analytics" | "security";
  className?: string;
}

export function DealMockup({
  type,
  name,
  size = "card",
  view = "overview",
  className,
}: DealMockupProps) {
  const compact = size === "card";

  // Dedicated secondary perspectives when user toggles tabs on Deal Detail page
  if (size === "detail" && view === "analytics") {
    return (
      <MockupShell title={`${name} — Telemetry & Performance`} compact={false} className={className}>
        <div className="grid grid-cols-3 gap-2.5">
          {[
            { label: "P99 Latency", value: "38 ms", delta: "-19%" },
            { label: "Monthly Active Ops", value: "142.8K", delta: "+34%" },
            { label: "Uptime (90d)", value: "99.99%", delta: "SLA Met" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-lg border border-border-hairline bg-canvas p-3"
            >
              <div className="text-[11px] text-ink-muted">{stat.label}</div>
              <div className="mt-1 flex items-baseline justify-between">
                <span className="font-mono text-base font-semibold text-ink tabular-nums">
                  {stat.value}
                </span>
                <span className="font-mono text-[10px] font-medium text-emerald-600 dark:text-emerald-400">
                  {stat.delta}
                </span>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-3 rounded-lg border border-border-hairline bg-canvas p-3.5">
          <div className="mb-3 flex items-center justify-between text-[11px] text-ink-muted">
            <span>Throughput & Reliability Benchmark (Last 14 Days)</span>
            <span className="font-mono text-emerald-600 dark:text-emerald-400">0 Errors</span>
          </div>
          <div className="flex h-24 items-end gap-1.5">
            {[48, 62, 55, 74, 68, 82, 79, 91, 86, 94, 88, 96, 92, 99].map((h, i) => (
              <div key={i} className="flex flex-1 flex-col items-center gap-1">
                <div
                  className="w-full rounded-t bg-emerald-500/80 transition-all dark:bg-emerald-400/80"
                  style={{ height: `${h}%` }}
                />
              </div>
            ))}
          </div>
        </div>
      </MockupShell>
    );
  }

  if (size === "detail" && view === "security") {
    return (
      <MockupShell title={`${name} — Security & Tenant Isolation`} compact={false} className={className}>
        <div className="space-y-2.5">
          <div className="flex items-center justify-between rounded-lg border border-emerald-600/25 bg-emerald-50/70 px-3.5 py-2.5 dark:border-emerald-500/30 dark:bg-emerald-950/30">
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
              <span className="text-xs font-semibold text-emerald-900 dark:text-emerald-200">
                Dealstra Security Verification Passed
              </span>
            </div>
            <span className="font-mono text-[11px] text-emerald-700 dark:text-emerald-300">
              TLS 1.3 · AES-256-GCM
            </span>
          </div>
          {[
            { check: "Tenant Data Encryption at Rest", detail: "Per-workspace KMS envelope keys", status: "Verified" },
            { check: "Zero Third-Party AI Model Training", detail: "Strict enterprise zero-retention DPA", status: "Enforced" },
            { check: "SAML 2.0 & Role-Based Access", detail: "Granular audit logs & IP allowlist", status: "Active" },
          ].map((row) => (
            <div
              key={row.check}
              className="flex items-center justify-between rounded-lg border border-border-hairline bg-canvas px-3.5 py-2.5"
            >
              <div>
                <div className="text-xs font-medium text-ink">{row.check}</div>
                <div className="text-[11px] text-ink-muted">{row.detail}</div>
              </div>
              <span className="inline-flex items-center gap-1 rounded-full bg-subtle px-2 py-0.5 font-mono text-[10px] font-medium text-emerald-600 dark:text-emerald-400">
                <CheckCircle2 className="h-3 w-3" />
                {row.status}
              </span>
            </div>
          ))}
        </div>
      </MockupShell>
    );
  }

  return (
    <MockupShell
      title={compact ? name : `${name} — Live Workspace`}
      compact={compact}
      className={className}
    >
      {renderVisual(type, compact)}
    </MockupShell>
  );
}

function MockupShell({
  title,
  compact,
  className,
  children,
}: {
  title: string;
  compact: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-xl border border-border-hairline bg-subtle/80 dark:bg-[#0D0F14]",
        compact ? "p-2.5" : "p-3.5",
        className
      )}
    >
      <div className="mb-2.5 flex items-center justify-between border-b border-border-hairline pb-2">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-ink/15" />
          <span className="h-2 w-2 rounded-full bg-ink/15" />
          <span className="h-2 w-2 rounded-full bg-ink/15" />
          <span className="ml-1.5 truncate font-mono text-[10px] font-medium text-ink-muted">
            {title}
          </span>
        </div>
        <span className="inline-flex items-center gap-1 font-mono text-[9px] text-emerald-600 dark:text-emerald-400">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
          LIVE
        </span>
      </div>
      {children}
    </div>
  );
}

function renderVisual(type: MockupType, compact: boolean) {
  const pad = compact ? "p-2" : "p-3";

  switch (type) {
    case "workflow-canvas":
      return (
        <div className="space-y-2">
          <div className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-1.5">
            <div className={cn("flex min-w-0 items-center gap-2 rounded-lg border border-border-hairline bg-surface", pad)}>
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                <GitBranch className="h-3.5 w-3.5" />
              </span>
              <div className="min-w-0">
                <div className="truncate text-[11px] font-semibold text-ink">Stripe Invoice Paid</div>
                <div className="truncate font-mono text-[9px] text-ink-muted">webhook.v2 · 14ms</div>
              </div>
            </div>
            <div className="h-px w-3 shrink-0 bg-emerald-500/50 sm:w-4" />
            <div className={cn("flex min-w-0 items-center gap-2 rounded-lg border border-emerald-500/35 bg-surface shadow-xs", pad)}>
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
                <Bot className="h-3.5 w-3.5" />
              </span>
              <div className="min-w-0">
                <div className="truncate text-[11px] font-semibold text-ink">Schema Agent</div>
                <div className="truncate font-mono text-[9px] text-emerald-600 dark:text-emerald-400">JSON valid ✓</div>
              </div>
            </div>
          </div>
          <div className="flex items-center justify-between rounded-lg border border-border-hairline bg-surface px-2.5 py-1.5 font-mono text-[10px]">
            <span className="text-ink-muted">Approval Gate → #rev-ops</span>
            <span className="rounded bg-emerald-500/10 px-1.5 py-0.5 text-emerald-600 dark:text-emerald-400">
              99.98% pass
            </span>
          </div>
        </div>
      );

    case "executive-docs":
      return (
        <div className="rounded-lg border border-border-hairline bg-surface p-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <FileText className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" />
              <span className="text-[11px] font-semibold text-ink">Q4 Enterprise Proposal</span>
            </div>
            <span className="rounded-full bg-blue-500/10 px-2 py-0.5 font-mono text-[9px] text-blue-600 dark:text-blue-400">
              3 readers live
            </span>
          </div>
          <div className="mt-2.5 grid grid-cols-3 gap-1.5">
            <div className="col-span-2 space-y-1.5">
              <div className="h-2 w-4/5 rounded bg-ink/12" />
              <div className="h-2 w-full rounded bg-ink/8" />
              <div className="h-2 w-2/3 rounded bg-ink/8" />
            </div>
            <div className="rounded border border-border-hairline bg-subtle p-1.5 text-right">
              <div className="font-mono text-[8px] text-ink-muted">ARR Lift</div>
              <div className="font-mono text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                +47%
              </div>
            </div>
          </div>
        </div>
      );

    case "analytics-pulse":
      return (
        <div className="space-y-2 rounded-lg border border-border-hairline bg-surface p-2.5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <Activity className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400" />
              <span className="text-[11px] font-semibold text-ink">Checkout Funnel</span>
            </div>
            <span className="font-mono text-[10px] text-emerald-600 dark:text-emerald-400">
              4.2 KB · Cookieless
            </span>
          </div>
          <div className="flex h-12 items-end gap-1 pt-1">
            {[38, 45, 42, 60, 58, 72, 68, 84, 79, 92, 96].map((v, idx) => (
              <div
                key={idx}
                className="flex-1 rounded-t bg-sky-500/75 dark:bg-sky-400/75"
                style={{ height: `${v}%` }}
              />
            ))}
          </div>
        </div>
      );

    case "design-tokens":
      return (
        <div className="space-y-2 rounded-lg border border-border-hairline bg-surface p-2.5">
          <div className="flex items-center justify-between text-[10px]">
            <span className="font-mono font-medium text-ink">figma://tokens.json</span>
            <span className="rounded bg-violet-500/10 px-1.5 py-0.5 font-mono text-[9px] text-violet-600 dark:text-violet-400">
              PR #284 merged
            </span>
          </div>
          <div className="grid grid-cols-4 gap-1.5">
            {["#0B0F17", "#FAFAF9", "#059669", "#B45309"].map((hex) => (
              <div key={hex} className="rounded border border-border-hairline p-1">
                <div className="h-4 w-full rounded-xs border border-black/10" style={{ backgroundColor: hex }} />
                <div className="mt-1 truncate font-mono text-[8px] text-ink-muted">{hex}</div>
              </div>
            ))}
          </div>
        </div>
      );

    case "security-compliance":
      return (
        <div className="space-y-1.5 rounded-lg border border-border-hairline bg-surface p-2.5">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-1.5 text-[11px] font-semibold text-ink">
              <Lock className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
              SOC2 Type II Controls
            </span>
            <span className="font-mono text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
              98 / 98 Passed
            </span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-subtle">
            <div className="h-full w-[98%] rounded-full bg-emerald-500" />
          </div>
          <div className="flex items-center justify-between pt-0.5 font-mono text-[9px] text-ink-muted">
            <span>AWS · GitHub · Okta Synced</span>
            <span>Audit Ready</span>
          </div>
        </div>
      );

    case "crm-pipeline":
      return (
        <div className="grid grid-cols-3 gap-1.5">
          {[
            { stage: "Qualified", val: "$48k", items: 2 },
            { stage: "Proposal", val: "$92k", items: 2 },
            { stage: "Won", val: "$126k", items: 1, won: true },
          ].map((col) => (
            <div
              key={col.stage}
              className="rounded-lg border border-border-hairline bg-surface p-2"
            >
              <div className="flex items-center justify-between text-[9px] font-medium text-ink-muted">
                <span>{col.stage}</span>
                <span className="font-mono text-ink">{col.val}</span>
              </div>
              <div className="mt-1.5 space-y-1">
                {Array.from({ length: col.items }).map((_, i) => (
                  <div
                    key={i}
                    className={cn(
                      "h-3.5 rounded border px-1.5",
                      col.won
                        ? "border-emerald-500/30 bg-emerald-500/10"
                        : "border-border-hairline bg-subtle"
                    )}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      );

    case "api-trace":
      return (
        <div className="space-y-1.5 rounded-lg border border-border-hairline bg-surface p-2.5 font-mono text-[10px]">
          <div className="flex items-center justify-between text-ink">
            <span className="flex items-center gap-1.5">
              <Terminal className="h-3 w-3 text-cyan-600 dark:text-cyan-400" />
              POST /v2/checkout
            </span>
            <span className="text-emerald-600 dark:text-emerald-400">200 OK · 24ms</span>
          </div>
          {[
            { span: "auth.verifyJWT", w: "28%", ms: "4ms" },
            { span: "db.pg_query", w: "52%", ms: "14ms" },
            { span: "stripe.intent", w: "20%", ms: "6ms" },
          ].map((row) => (
            <div key={row.span} className="flex items-center gap-2 text-[9px] text-ink-muted">
              <span className="w-24 truncate">{row.span}</span>
              <div className="h-1.5 flex-1 rounded-full bg-subtle">
                <div className="h-full rounded-full bg-cyan-500/80" style={{ width: row.w }} />
              </div>
              <span className="w-8 text-right">{row.ms}</span>
            </div>
          ))}
        </div>
      );

    case "email-deliverability":
      return (
        <div className="space-y-2 rounded-lg border border-border-hairline bg-surface p-2.5">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-1.5 text-[11px] font-semibold text-ink">
              <Mail className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
              Inbox Placement
            </span>
            <span className="font-mono text-xs font-semibold text-emerald-600 dark:text-emerald-400">
              99.7%
            </span>
          </div>
          <div className="flex gap-1.5 font-mono text-[9px]">
            {["SPF PASS", "DKIM 2048", "DMARC p=reject"].map((badge) => (
              <span
                key={badge}
                className="rounded border border-emerald-500/25 bg-emerald-500/10 px-1.5 py-0.5 text-emerald-700 dark:text-emerald-300"
              >
                {badge}
              </span>
            ))}
          </div>
        </div>
      );

    case "form-funnel":
      return (
        <div className="space-y-1.5 rounded-lg border border-border-hairline bg-surface p-2.5">
          <div className="flex items-center justify-between text-[10px]">
            <span className="font-semibold text-ink">Client Intake · Step 2/3</span>
            <span className="font-mono text-emerald-600 dark:text-emerald-400">78% completion</span>
          </div>
          <div className="space-y-1.5">
            <div className="flex items-center justify-between rounded border border-border-hairline bg-subtle px-2 py-1 text-[10px] text-ink-muted">
              <span>Company Size</span>
              <span className="font-medium text-ink">10–50 seats</span>
            </div>
            <div className="flex items-center justify-between rounded border border-rose-500/30 bg-rose-500/5 px-2 py-1 text-[10px]">
              <span className="text-ink-muted">Retainer Deposit</span>
              <span className="font-mono font-semibold text-ink">$2,500 · 0% Fee</span>
            </div>
          </div>
        </div>
      );

    case "knowledge-graph":
      return (
        <div className="space-y-2 rounded-lg border border-border-hairline bg-surface p-2.5">
          <div className="flex items-center gap-1.5 rounded border border-border-hairline bg-subtle px-2 py-1 text-[10px] text-ink-muted">
            <Sparkles className="h-3 w-3 text-indigo-500" />
            <span className="truncate">/ask What is our EU data retention SLA?</span>
          </div>
          <div className="flex items-center justify-between font-mono text-[9px]">
            <span className="text-ink">90 days encrypted · Cited [RFC-14 §3.2]</span>
            <span className="text-emerald-600 dark:text-emerald-400">ACL Safe</span>
          </div>
        </div>
      );

    case "concierge-desk":
      return (
        <div className="space-y-1.5 rounded-lg border border-border-hairline bg-surface p-2.5">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-1.5 text-[11px] font-semibold text-ink">
              <MessageSquare className="h-3.5 w-3.5 text-teal-600 dark:text-teal-400" />
              Slack Connect · Acme Corp
            </span>
            <span className="rounded bg-amber-500/10 px-1.5 py-0.5 font-mono text-[9px] text-amber-700 dark:text-amber-300">
              $4,200 MRR
            </span>
          </div>
          <div className="flex items-center justify-between font-mono text-[9px] text-ink-muted">
            <span>Linked Linear ENG-412</span>
            <span className="text-emerald-600 dark:text-emerald-400">SLA: 6m left</span>
          </div>
        </div>
      );

    case "interactive-demo":
      return (
        <div className="space-y-2 rounded-lg border border-border-hairline bg-surface p-2.5">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-1.5 text-[11px] font-semibold text-ink">
              <Play className="h-3 w-3 fill-current text-pink-600 dark:text-pink-400" />
              HTML Product Sandbox
            </span>
            <span className="font-mono text-[9px] text-ink-muted">62 KB gzip</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-subtle">
              <div className="h-full w-3/4 rounded-full bg-pink-500" />
            </div>
            <span className="font-mono text-[9px] text-emerald-600 dark:text-emerald-400">
              2.1x Demo Lift
            </span>
          </div>
        </div>
      );
  }
}
