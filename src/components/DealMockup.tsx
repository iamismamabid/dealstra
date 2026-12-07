import React from "react";
import Image from "next/image";
import { CheckCircle2, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";
import { MockupType } from "@/types/deal";

interface DealMockupProps {
  type: MockupType;
  name: string;
  coverImage?: string;
  heroMetric?: string;
  accentHex?: string;
  size?: "card" | "hero" | "detail";
  view?: "overview" | "analytics" | "security";
  className?: string;
  priority?: boolean;
}

const FALLBACK_IMAGES: Record<MockupType, string> = {
  "workflow-canvas": "/images/deal-ai.jpg",
  "knowledge-graph": "/images/deal-ai.jpg",
  "executive-docs": "/images/deal-design.jpg",
  "interactive-demo": "/images/deal-design.jpg",
  "design-tokens": "/images/deal-tokens.jpg",
  "analytics-pulse": "/images/deal-analytics.jpg",
  "form-funnel": "/images/deal-analytics.jpg",
  "security-compliance": "/images/deal-security.jpg",
  "api-trace": "/images/deal-dev.jpg",
  "crm-pipeline": "/images/deal-revenue.jpg",
  "email-deliverability": "/images/deal-revenue.jpg",
  "concierge-desk": "/images/deal-revenue.jpg",
};

export function DealMockup({
  type,
  name,
  coverImage,
  heroMetric,
  size = "card",
  view = "overview",
  className,
  priority = false,
}: DealMockupProps) {
  const imageSrc = coverImage ?? FALLBACK_IMAGES[type] ?? "/images/hero-vault.jpg";
  const metricLabel = heroMetric ?? "Audited Architecture · 99.98% SLA";

  // Interactive secondary views on Deal Detail page
  if (size === "detail" && view === "analytics") {
    return (
      <div className={cn("glass-panel overflow-hidden rounded-2xl p-4 sm:p-5", className)}>
        <div className="mb-3 flex items-center justify-between border-b border-border-hairline pb-2.5">
          <span className="font-mono text-[11px] font-medium text-ink-muted">
            {name} — Production Telemetry &amp; SLA
          </span>
          <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-emerald-500">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            VERIFIED BENCHMARK
          </span>
        </div>

        <div className="grid grid-cols-3 gap-3">
          {[
            { label: "P99 Edge Latency", value: "38 ms", delta: "-19%" },
            { label: "Verified Ops / Mo", value: "142.8K", delta: "+34%" },
            { label: "90-Day Uptime", value: "99.99%", delta: "SLA Met" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl border border-border-hairline bg-canvas/80 p-3.5"
            >
              <div className="text-[11px] text-ink-muted">{stat.label}</div>
              <div className="mt-1.5 flex items-baseline justify-between gap-2">
                <span className="font-mono text-lg font-semibold text-ink tabular-nums">
                  {stat.value}
                </span>
                <span className="font-mono text-[10px] font-medium text-emerald-500">
                  {stat.delta}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-3 rounded-xl border border-border-hairline bg-canvas/80 p-4">
          <div className="mb-3 flex items-center justify-between text-[11px] text-ink-muted">
            <span>Chaos &amp; Throughput Stress Profile (14-Day Window)</span>
            <span className="font-mono text-emerald-500">0 Dropped Requests</span>
          </div>
          <div className="flex h-28 items-end gap-1.5">
            {[52, 66, 59, 76, 71, 85, 81, 92, 88, 95, 91, 98, 94, 99].map((h, i) => (
              <div
                key={i}
                className="flex-1 rounded-t bg-gradient-to-t from-emerald-600/40 to-emerald-400"
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (size === "detail" && view === "security") {
    return (
      <div className={cn("glass-panel overflow-hidden rounded-2xl p-4 sm:p-5", className)}>
        <div className="mb-3 flex items-center justify-between border-b border-border-hairline pb-2.5">
          <span className="font-mono text-[11px] font-medium text-ink-muted">
            {name} — Tenant Isolation &amp; Compliance
          </span>
          <span className="font-mono text-[10px] text-emerald-500">TLS 1.3 · AES-256-GCM</span>
        </div>

        <div className="space-y-2.5">
          <div className="flex items-center justify-between rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3">
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="h-4 w-4 text-emerald-500" />
              <span className="text-xs font-semibold text-ink">
                Dealstra Security Audit Passed
              </span>
            </div>
            <span className="font-mono text-[11px] text-emerald-500">Zero Critical CVEs</span>
          </div>
          {[
            {
              check: "Per-Tenant KMS Envelope Encryption",
              detail: "Customer workspaces isolated with dedicated encryption keys",
              status: "Verified",
            },
            {
              check: "Zero Third-Party AI Model Training",
              detail: "Contractual zero-data-retention API endpoints enforced",
              status: "Enforced",
            },
            {
              check: "SAML 2.0 SSO & Audit Log Streaming",
              detail: "Granular RBAC permissions and immutable action ledger",
              status: "Active",
            },
          ].map((row) => (
            <div
              key={row.check}
              className="flex items-center justify-between gap-3 rounded-xl border border-border-hairline bg-canvas/80 px-4 py-3"
            >
              <div>
                <div className="text-xs font-medium text-ink">{row.check}</div>
                <div className="text-[11px] text-ink-muted">{row.detail}</div>
              </div>
              <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[10px] font-medium text-emerald-500">
                <CheckCircle2 className="h-3 w-3" />
                {row.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Bespoke Studio Cover Bezel (Card, Hero Spotlight, Detail Overview)
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-xl border border-white/10 bg-[#05060A]",
        size === "card" ? "aspect-[16/10]" : "aspect-[16/10] sm:aspect-[16/9]",
        className
      )}
    >
      <Image
        src={imageSrc}
        alt={`${name} architectural studio render`}
        fill
        priority={priority}
        sizes={
          size === "card"
            ? "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            : "(max-width: 1024px) 100vw, 55vw"
        }
        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
      />

      {/* Specular top edge sheen */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent"
      />

      {/* Bottom obsidian vignette for crisp HUD legibility */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#05060A]/90 via-[#05060A]/15 to-[#05060A]/30"
      />

      {/* Floating Bottom Telemetry HUD */}
      <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-2 rounded-lg border border-white/10 bg-[#05060A]/75 px-3 py-1.5 backdrop-blur-md">
        <span className="flex min-w-0 items-center gap-2 font-mono text-[10px] text-slate-200">
          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400 shadow-[0_0_8px_#10B981]" />
          <span className="truncate">{metricLabel}</span>
        </span>
        <span className="shrink-0 font-mono text-[9px] font-semibold tracking-wider text-amber-200/90 uppercase">
          Audited
        </span>
      </div>
    </div>
  );
}
