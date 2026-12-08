"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Lock, ShieldCheck } from "lucide-react";
import { Logo } from "@/components/Logo";
import { useStore } from "@/context/StoreContext";

export function Footer() {
  const [email, setEmail] = useState("");
  const { pushToast } = useStore();

  const handleDispatchSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes("@")) {
      pushToast("Enter a valid work email", "We send one curated cohort digest every Tuesday.", "neutral");
      return;
    }
    pushToast(
      "Subscribed to Weekly Cohort Dispatch",
      `${email.trim()} will receive vetted launches before public release.`,
      "emerald"
    );
    setEmail("");
  };

  return (
    <footer className="border-t border-border-hairline bg-surface/60">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        {/* Institutional Trust Metrics Strip */}
        <div className="glass-panel mb-12 grid grid-cols-2 gap-4 rounded-2xl p-5 sm:grid-cols-4 sm:p-6">
          {[
            { label: "Escrow Protected Volume", value: "$4.8M+" },
            { label: "Applicant Acceptance Rate", value: "4.1%" },
            { label: "24-Month Tool Survival", value: "99.4%" },
            { label: "Creator Revenue Split", value: "75 / 25" },
          ].map((stat) => (
            <div key={stat.label}>
              <div className="font-mono text-xl font-semibold tracking-tight text-ink tabular-nums sm:text-2xl">
                {stat.value}
              </div>
              <div className="mt-1 text-xs text-ink-muted">{stat.label}</div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link href="/" className="group inline-flex items-center">
              <Logo />
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink-muted">
              The curated lifetime software exchange for discerning product teams, agencies, and
              founders. Every product undergoes a 5-pillar technical &amp; financial audit before a
              single seat is sold.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3 text-xs text-ink-muted">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-600/20 bg-emerald-50 px-2.5 py-1 font-medium text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-950/50 dark:text-emerald-300">
                <ShieldCheck className="h-3.5 w-3.5" />
                Escrow Segregated Funds
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-border-hairline bg-subtle px-2.5 py-1">
                <Lock className="h-3.5 w-3.5" />
                KYC Verified Founders
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-5">
            <div>
              <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
                Marketplace
              </div>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <Link href="/#catalog" className="text-ink-muted transition-colors hover:text-ink">
                    Curated Catalog
                  </Link>
                </li>
                <li>
                  <Link href="/deals/veltrix-ai" className="text-ink-muted transition-colors hover:text-ink">
                    Spotlight Deal
                  </Link>
                </li>
                <li>
                  <Link href="/vault" className="text-ink-muted transition-colors hover:text-ink">
                    Buyer License Vault
                  </Link>
                </li>
                <li>
                  <Link href="/membership" className="text-ink-muted transition-colors hover:text-ink">
                    Dealstra Select VIP
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
                Governance
              </div>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <Link href="/trust" className="text-ink-muted transition-colors hover:text-ink">
                    5-Step Vetting Protocol
                  </Link>
                </li>
                <li>
                  <Link href="/trust#escrow" className="text-ink-muted transition-colors hover:text-ink">
                    60-Day Escrow Refunds
                  </Link>
                </li>
                <li>
                  <Link href="/trust#abandonware" className="text-ink-muted transition-colors hover:text-ink">
                    Abandonware Pledge
                  </Link>
                </li>
                <li>
                  <Link href="/refund-policy" className="text-ink-muted transition-colors hover:text-ink">
                    Refund Policy
                  </Link>
                </li>
                <li>
                  <Link href="/terms" className="text-ink-muted transition-colors hover:text-ink">
                    Terms of Service
                  </Link>
                </li>
                <li>
                  <Link href="/privacy" className="text-ink-muted transition-colors hover:text-ink">
                    Privacy Policy
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
                For SaaS Founders
              </div>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <Link href="/partners" className="text-ink-muted transition-colors hover:text-ink">
                    Partner With Dealstra
                  </Link>
                </li>
                <li>
                  <Link href="/partners#estimator" className="text-ink-muted transition-colors hover:text-ink">
                    75/25 Payout Calculator
                  </Link>
                </li>
                <li>
                  <Link href="/partners#apply" className="text-ink-muted transition-colors hover:text-ink">
                    Submit for Audit
                  </Link>
                </li>
                <li>
                  <Link href="/vendor" className="text-ink-muted transition-colors hover:text-ink">
                    Vendor Dashboard
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="lg:col-span-3">
            <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
              Weekly Audit Dispatch
            </div>
            <p className="mt-3 text-xs leading-relaxed text-ink-muted">
              One calm Tuesday brief covering newly audited SaaS releases and cohort allocations.
              Zero spam, zero countdown hype.
            </p>
            <form onSubmit={handleDispatchSubscribe} className="mt-3.5 flex gap-2">
              <input
                id="dispatch-email"
                name="dispatchEmail"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                className="w-full rounded-lg border border-border-hairline bg-canvas px-3 py-2 text-xs text-ink placeholder:text-ink-muted/70 focus:border-ink focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Subscribe to Weekly Dispatch"
                className="inline-flex shrink-0 items-center justify-center rounded-lg bg-ink px-3 py-2 text-xs font-medium text-canvas transition-opacity hover:opacity-90"
              >
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </form>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-border-hairline pt-6 text-xs text-ink-muted sm:flex-row sm:items-center">
          <div>© 2026 Dealstra Inc. Institutional Software Exchange. All audits independently logged.</div>
          <div className="flex flex-wrap items-center gap-5 font-mono text-[11px]">
            <Link href="/terms" className="transition-colors hover:text-ink">
              Terms
            </Link>
            <Link href="/privacy" className="transition-colors hover:text-ink">
              Privacy
            </Link>
            <Link href="/refund-policy" className="transition-colors hover:text-ink">
              60-Day Refund Policy
            </Link>
            <span>ESCROW LEDGER: VERIFIED</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
