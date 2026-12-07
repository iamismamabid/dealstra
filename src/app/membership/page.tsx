"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  Clock,
  Crown,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { cn, formatCurrency } from "@/lib/utils";

export default function MembershipPage() {
  const { isSelectMember, toggleSelectMember } = useStore();
  const [annualSpend, setAnnualSpend] = useState(1800);

  const rebate = Math.round(annualSpend * 0.1);
  const netBenefit = rebate - 129;

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      {/* Luxury Obsidian Black Card Hero */}
      <section className="relative overflow-hidden rounded-3xl border border-amber-400/30 bg-[#07090F] p-8 text-[#F5F7FA] shadow-[0_30px_80px_-24px_rgba(0,0,0,0.85)] sm:p-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-amber-300/60 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 -right-28 h-80 w-80 rounded-full bg-amber-500/15 blur-3xl"
        />

        <div className="relative grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-500/10 px-3 py-1 font-mono text-[11px] font-semibold text-amber-300">
              <Crown className="h-3.5 w-3.5" />
              DEALSTRA SELECT · INSTITUTIONAL PASS
            </div>

            <h1 className="mt-5 font-serif text-4xl leading-tight tracking-tight sm:text-5xl">
              Private access for teams building an{" "}
              <span className="italic text-amber-300">unfair software advantage.</span>
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-300">
              Designed for founders, CTOs, and agency principals who acquire multiple lifetime
              tools each year. Try our live demo toggle below to immediately preview Select pricing
              across the entire Dealstra catalog and Cart Drawer.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={toggleSelectMember}
                className={cn(
                  "inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition-all",
                  isSelectMember
                    ? "border border-emerald-400/40 bg-emerald-500/20 text-emerald-200 hover:bg-emerald-500/30"
                    : "bg-amber-400 text-[#0B0F17] hover:bg-amber-300"
                )}
              >
                <Sparkles className="h-4 w-4" />
                <span>
                  {isSelectMember
                    ? "Select Demo Pass Active (-10% Storewide) · Click to Pause"
                    : "Activate Select Demo Pass (-10% Storewide)"}
                </span>
              </button>

              <Link
                href="/#catalog"
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-medium text-white hover:bg-white/10"
              >
                <span>Shop With Select Pricing</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-md lg:col-span-5">
            <div className="flex items-baseline justify-between border-b border-white/10 pb-4">
              <div>
                <div className="font-mono text-xs uppercase tracking-wider text-amber-300">
                  Annual Membership
                </div>
                <div className="mt-1 font-mono text-4xl font-semibold tabular-nums">$129</div>
              </div>
              <span className="rounded-full border border-emerald-400/30 bg-emerald-500/15 px-2.5 py-1 font-mono text-[11px] text-emerald-300">
                Pays for itself at $1,290 spend
              </span>
            </div>

            <ul className="mt-5 space-y-3 text-xs text-slate-200">
              {[
                "10% instant discount stacked on every deal & agency tier",
                "Extended 90-day 1-click Escrow Refund window (vs 60 days)",
                "48-hour early access to capped 400-seat flagship drops",
                "Priority concierge sourcing for requested SaaS categories",
              ].map((perk) => (
                <li key={perk} className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-300" />
                  <span>{perk}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Break-Even Calculator */}
      <section className="glass-panel mt-10 rounded-3xl p-6 sm:p-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
              Select Pass Break-Even Calculator
            </div>
            <h2 className="mt-1.5 text-2xl font-semibold text-ink">
              Estimate your annual Select savings
            </h2>
            <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
              Slide to your estimated annual software acquisition volume across solo and agency
              tiers.
            </p>

            <div className="mt-6">
              <div className="flex justify-between text-xs">
                <span className="font-medium text-ink">Planned Annual Dealstra Spend</span>
                <span className="font-mono font-semibold text-ink tabular-nums">
                  {formatCurrency(annualSpend)}
                </span>
              </div>
              <input
                id="membership-spend"
                name="membershipSpend"
                type="range"
                min={500}
                max={5000}
                step={100}
                value={annualSpend}
                onChange={(e) => setAnnualSpend(Number(e.target.value))}
                className="mt-2.5 w-full accent-amber-600"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:col-span-6">
            <div className="rounded-2xl border border-border-hairline bg-canvas p-4">
              <div className="text-xs text-ink-muted">10% Instant Rebate</div>
              <div className="mt-1.5 font-mono text-2xl font-semibold text-ink tabular-nums">
                {formatCurrency(rebate)}
              </div>
            </div>
            <div className="rounded-2xl border border-border-hairline bg-canvas p-4">
              <div className="text-xs text-ink-muted">Select Pass Fee</div>
              <div className="mt-1.5 font-mono text-2xl font-semibold text-ink-muted tabular-nums">
                -$129
              </div>
            </div>
            <div
              className={cn(
                "rounded-2xl border p-4",
                netBenefit >= 0
                  ? "border-emerald-600/25 bg-emerald-50/70 dark:border-emerald-500/30 dark:bg-emerald-950/30"
                  : "border-border-hairline bg-canvas"
              )}
            >
              <div className="text-xs text-ink-muted">Net Cash Benefit</div>
              <div
                className={cn(
                  "mt-1.5 font-mono text-2xl font-semibold tabular-nums",
                  netBenefit >= 0
                    ? "text-emerald-700 dark:text-emerald-300"
                    : "text-ink-muted"
                )}
              >
                {netBenefit >= 0 ? `+${formatCurrency(netBenefit)}` : formatCurrency(netBenefit)}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Extra Membership Guarantees */}
      <section className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
        {[
          {
            icon: <Clock className="h-4 w-4 text-amber-600 dark:text-amber-400" />,
            title: "90-Day Extended Escrow",
            desc: "Take a full quarter to deploy tools into live client workflows with instant 1-click refund eligibility.",
          },
          {
            icon: <Sparkles className="h-4 w-4 text-amber-600 dark:text-amber-400" />,
            title: "48h Early Cohort Allocation",
            desc: "Reserve high-demand Tier 3 Agency licenses before capped cohorts sell out publicly.",
          },
          {
            icon: <ShieldCheck className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />,
            title: "Priority Audit Concierge",
            desc: "Request custom security & SaaS categories directly to our Dealstra scouting committee.",
          },
        ].map((box) => (
          <div
            key={box.title}
            className="glass-panel rounded-2xl p-5"
          >
            <div className="flex items-center gap-2 text-sm font-semibold text-ink">
              {box.icon}
              <span>{box.title}</span>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-ink-muted">{box.desc}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
