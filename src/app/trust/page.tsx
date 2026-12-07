"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ChevronDown,
  Lock,
  ShieldAlert,
  ShieldCheck,
  Umbrella,
} from "lucide-react";
import { cn } from "@/lib/utils";

const FAQS = [
  {
    q: "How does Dealstra actually fund 1-click Escrow refunds without vendor delay?",
    a: "When you purchase any cohort license on Dealstra, 100% of proceeds remain inside our segregated Trust Escrow ledger for your entire 60-day (or 90-day Select) guarantee period. Vendors receive milestone payouts only after the protection window matures — which is why refunds inside your Vault execute instantaneously without waiting on vendor support queues.",
  },
  {
    q: "What happens if a lifetime software product shuts down or turns into abandonware?",
    a: "Every Dealstra deal is backed by our 12-Month No-Abandonware Replacement Pledge. If an audited product ceases service or shuts down API access within 12 months of your purchase, Dealstra automatically credits 100% of your purchase amount into your Vault toward any replacement product.",
  },
  {
    q: "Why do only 4.1% of SaaS applications pass your audit?",
    a: "Unlike volume-driven marketplaces that accept almost any early beta script, Dealstra disqualifies products with unverified founders, unstable unit economics (e.g., unsustainable uncapped AI token promises), missing backups, or under 99.5% historical uptime.",
  },
  {
    q: "Why do SaaS founders accept Dealstra's audits and high standards?",
    a: "Because Dealstra pays founders 75% of revenue (vs ~30–40% on legacy coupon sites), enforces firm seat limits, and surrounds their product with institutional credibility — attracting high-LTV enterprise & agency buyers who upgrade cleanly.",
  },
];

export default function TrustPage() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div>
      {/* Editorial Hero */}
      <section className="border-b border-border-hairline bg-editorial-grid py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-600/20 bg-surface px-3 py-1 font-mono text-[11px] font-semibold text-emerald-700 dark:border-emerald-500/30 dark:text-emerald-300">
              <ShieldCheck className="h-3.5 w-3.5" />
              DEALSTRA TRUST &amp; GOVERNANCE CHARTER
            </div>

            <h1 className="mt-5 font-serif text-4xl leading-tight tracking-tight text-ink sm:text-5xl lg:text-6xl">
              Why 95.9% of submitted software{" "}
              <span className="italic text-ink-muted">never makes it to Dealstra.</span>
            </h1>

            <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-muted">
              A lifetime software deal is only valuable if the company is alive, secure, and
              shipping three years from now. Every product in our catalog passes a transparent
              5-pillar engineering and financial inspection before a single key is minted.
            </p>
          </div>

          {/* 4.1% Funnel */}
          <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-4">
            {[
              { count: "1,000", stage: "SaaS Applications", note: "Quarterly inbound & partner pitches", pct: "100%" },
              { count: "310", stage: "Pass Initial Financials", note: "Unit economics & sustainable caps", pct: "31%" },
              { count: "118", stage: "Pass Security & Uptime", note: "72h chaos load + GDPR/SOC2 check", pct: "11.8%" },
              { count: "41", stage: "Accepted Cohort Deals", note: "Full KYC + Escrow Contract Signed", pct: "4.1%", highlight: true },
            ].map((item) => (
              <div
                key={item.stage}
                className={cn(
                  "rounded-2xl border p-5",
                  item.highlight
                    ? "border-emerald-600/30 bg-emerald-50/70 dark:border-emerald-500/30 dark:bg-emerald-950/30"
                    : "border-border-hairline bg-surface"
                )}
              >
                <div className="flex items-baseline justify-between">
                  <span className="font-mono text-3xl font-semibold text-ink tabular-nums">
                    {item.count}
                  </span>
                  <span className="font-mono text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                    {item.pct}
                  </span>
                </div>
                <div className="mt-2 text-sm font-semibold text-ink">{item.stage}</div>
                <div className="mt-1 text-xs text-ink-muted">{item.note}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Escrow & Abandonware Pillars */}
      <section id="escrow" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="rounded-3xl border border-border-hairline bg-surface p-7 sm:p-8">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500/12 text-emerald-600 dark:text-emerald-400">
              <Lock className="h-5 w-5" />
            </div>
            <h2 className="mt-5 text-2xl font-semibold text-ink">
              Segregated Escrow Refund Architecture
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
              On legacy deal marketplaces, funds clear immediately to vendor &amp; platform accounts —
              making refunds dependent on support ticket backlogs. On Dealstra, your payment sits
              in a protected Escrow ledger for 60 days (90 days for Select members). Click{" "}
              <strong className="text-ink">1-Click Escrow Refund</strong> inside your Vault anytime
              during your window and funds return automatically.
            </p>
            <div className="mt-5 grid grid-cols-2 gap-3 text-xs">
              <div className="rounded-xl border border-border-hairline bg-canvas p-3">
                <div className="font-mono text-lg font-semibold text-ink">60 Days</div>
                <div className="text-ink-muted">Standard Member Window</div>
              </div>
              <div className="rounded-xl border border-amber-500/25 bg-amber-500/10 p-3">
                <div className="font-mono text-lg font-semibold text-amber-800 dark:text-amber-300">
                  90 Days
                </div>
                <div className="text-amber-900/80 dark:text-amber-300/80">
                  Dealstra Select Window
                </div>
              </div>
            </div>
          </div>

          <div id="abandonware" className="rounded-3xl border border-border-hairline bg-surface p-7 sm:p-8">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-500/12 text-amber-700 dark:text-amber-300">
              <Umbrella className="h-5 w-5" />
            </div>
            <h2 className="mt-5 text-2xl font-semibold text-ink">
              12-Month No-Abandonware Pledge
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
              Even after thorough runway stress-testing, startups face unpredictable shifts. Should
              any Dealstra-listed vendor cease product operations or breach core uptime SLAs within
              12 months of your purchase date, our Reserve Protection Fund issues 100% Vault
              credit automatically — zero forms or disputes required.
            </p>
            <div className="mt-5 rounded-xl border border-border-hairline bg-canvas p-4 text-xs">
              <div className="flex items-center gap-2 font-semibold text-ink">
                <ShieldAlert className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                <span>24-Month Audited Cohort Survival Rate: 99.4%</span>
              </div>
              <div className="mt-1 text-ink-muted">
                Continuous automated uptime probes monitor every listed endpoint daily.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Institutional FAQ Accordion */}
      <section className="mx-auto max-w-4xl px-4 pb-20 sm:px-6 lg:px-8">
        <h2 className="text-center text-2xl font-semibold text-ink sm:text-3xl">
          Governance &amp; Audit FAQ
        </h2>
        <div className="mt-8 space-y-3">
          {FAQS.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={item.q}
                className="overflow-hidden rounded-2xl border border-border-hairline bg-surface"
              >
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-ink"
                >
                  <span>{item.q}</span>
                  <ChevronDown
                    className={cn(
                      "h-4 w-4 shrink-0 text-ink-muted transition-transform",
                      isOpen && "rotate-180"
                    )}
                  />
                </button>
                {isOpen && (
                  <div className="border-t border-border-hairline bg-canvas px-5 py-4 text-xs leading-relaxed text-ink-muted">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/#catalog"
            className="inline-flex items-center gap-2 rounded-xl bg-ink px-6 py-3 text-sm font-medium text-canvas transition-opacity hover:opacity-90"
          >
            <span>Browse Audited Software Cohort</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
