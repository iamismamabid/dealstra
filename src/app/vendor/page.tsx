"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  ExternalLink,
  Lock,
  Plus,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { DEALS } from "@/data/deals";
import { formatCurrency } from "@/lib/utils";

export default function VendorDashboardPage() {
  const { user, partnerApplications } = useStore();

  const livePartnerDeals = DEALS.filter((d) => Boolean(d.partnerCheckoutUrl));

  return (
    <div className="bg-cinema-glow py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="glass-panel overflow-hidden rounded-3xl">
          <div className="flex flex-col justify-between gap-4 border-b border-white/10 bg-[#0B0F17] px-6 py-7 text-white sm:flex-row sm:items-center sm:px-8">
            <div>
              <div className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-400">
                <Building2 className="h-3.5 w-3.5" />
                Dealstra Partner Portal
              </div>
              <h1 className="mt-1.5 font-serif text-3xl tracking-tight sm:text-4xl">
                Vendor Dashboard
              </h1>
              <p className="mt-1 text-xs text-slate-300">
                Track your SaaS audit submissions, live lifetime deal listings, and 75/25 payout
                terms.
              </p>
            </div>

            <Link
              href="/partners#apply"
              className="btn-orange-cta inline-flex shrink-0 items-center justify-center gap-2 rounded-xl px-5 py-3 text-xs font-semibold"
            >
              <Plus className="h-4 w-4" />
              <span>Submit New SaaS Deal</span>
            </Link>
          </div>

          {!user ? (
            <div className="p-8 text-center sm:p-12">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-subtle text-ink">
                <Lock className="h-5 w-5" />
              </div>
              <h2 className="mt-4 text-lg font-semibold text-ink">
                Sign in to access your Vendor Dashboard
              </h2>
              <p className="mx-auto mt-1.5 max-w-md text-xs leading-relaxed text-ink-muted">
                Sign in with your Dealstra account to view your submitted partner applications and
                live listing status synced with Neon PostgreSQL.
              </p>
              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                <Link
                  href="/login"
                  className="btn-orange-cta inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-semibold"
                >
                  <span>Sign In</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  href="/signup"
                  className="rounded-xl border border-border-hairline px-5 py-2.5 text-xs font-semibold text-ink hover:border-ink/30"
                >
                  Create Free Account
                </Link>
              </div>
            </div>
          ) : (
            <div className="space-y-8 p-6 sm:p-8">
              {/* KPI Strip */}
              <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
                {[
                  {
                    label: "Your Applications",
                    value: String(partnerApplications.length),
                    sub: "Saved in Neon Postgres",
                  },
                  {
                    label: "Live Partner Deals",
                    value: String(livePartnerDeals.length),
                    sub: "Active tracked checkouts",
                  },
                  {
                    label: "Founder Revenue Split",
                    value: "75% / 25%",
                    sub: "Zero upfront listing fee",
                  },
                  {
                    label: "Payout Settlement",
                    value: "60-Day Hold",
                    sub: "Payoneer or Wise",
                  },
                ].map((kpi) => (
                  <div
                    key={kpi.label}
                    className="rounded-2xl border border-border-hairline bg-subtle p-4"
                  >
                    <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-ink-muted">
                      {kpi.label}
                    </div>
                    <div className="mt-1.5 font-mono text-2xl font-semibold text-ink">
                      {kpi.value}
                    </div>
                    <div className="mt-0.5 text-[11px] text-ink-muted">{kpi.sub}</div>
                  </div>
                ))}
              </div>

              {/* Submitted Partner Applications */}
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-base font-semibold text-ink">
                    Your Submitted Deal Applications
                  </h2>
                  <span className="font-mono text-[11px] text-ink-muted">
                    Signed in as {user.email}
                  </span>
                </div>

                {partnerApplications.length === 0 ? (
                  <div className="mt-3 rounded-2xl border border-dashed border-border-hairline bg-subtle p-6 text-center">
                    <p className="text-xs text-ink-muted">
                      No partner applications submitted under {user.email} yet.
                    </p>
                    <Link
                      href="/partners#apply"
                      className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#4338CA] hover:underline dark:text-indigo-300"
                    >
                      <span>Submit your SaaS product for 5-step audit</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                ) : (
                  <div className="mt-3 space-y-3">
                    {partnerApplications.map((app) => (
                      <div
                        key={app.id}
                        className="flex flex-col justify-between gap-3 rounded-2xl border border-border-hairline bg-surface p-4 sm:flex-row sm:items-center"
                      >
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-mono text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">
                              {app.id}
                            </span>
                            <span className="rounded-full bg-amber-500/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-amber-700 dark:text-amber-300">
                              {app.status}
                            </span>
                          </div>
                          <div className="mt-1 text-sm font-semibold text-ink">
                            {app.productName}{" "}
                            <span className="font-normal text-ink-muted">· {app.category}</span>
                          </div>
                          <div className="mt-0.5 font-mono text-[11px] text-ink-muted">
                            Tier Price: {formatCurrency(app.proposedTierPrice)} · Seat Cap:{" "}
                            {app.allocationCap} · Submitted {app.submittedAt}
                          </div>
                        </div>

                        <a
                          href={app.websiteUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-border-hairline px-3 py-2 text-xs font-medium text-ink hover:border-ink/30"
                        >
                          <span>Visit Product</span>
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Live Tracked Partner Deals */}
              <div>
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-4 w-4 text-emerald-500" />
                  <h2 className="text-base font-semibold text-ink">
                    Live Tracked Partner Deals on Dealstra
                  </h2>
                </div>
                <div className="mt-3 grid grid-cols-1 gap-4 md:grid-cols-2">
                  {livePartnerDeals.map((deal) => (
                    <div
                      key={deal.slug}
                      className="flex flex-col justify-between gap-4 rounded-2xl border border-border-hairline bg-surface p-5"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-emerald-700 dark:text-emerald-300">
                            <CheckCircle2 className="h-3 w-3" />
                            LIVE PARTNER DEAL
                          </span>
                          <span className="inline-flex items-center gap-1 font-mono text-[11px] text-ink-muted">
                            <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" />
                            Audit {deal.audit.overallScore}/100
                          </span>
                        </div>
                        <h3 className="mt-2.5 text-base font-semibold text-ink">{deal.name}</h3>
                        <p className="mt-1 text-xs text-ink-muted">{deal.tagline}</p>
                      </div>

                      <div className="flex items-center justify-between border-t border-border-hairline pt-3 text-xs">
                        <span className="font-mono text-ink-muted">
                          {deal.buyersCount} buyers · {deal.remainingAllocation} seats left
                        </span>
                        <Link
                          href={`/deals/${deal.slug}`}
                          className="inline-flex items-center gap-1 font-semibold text-[#4338CA] hover:underline dark:text-indigo-300"
                        >
                          <span>View Live Deal</span>
                          <ArrowRight className="h-3 w-3" />
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
