"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Scale, ShieldCheck, X } from "lucide-react";
import { TrustScoreBadge } from "@/components/TrustScoreBadge";
import { getDealBySlug } from "@/data/deals";
import { useStore } from "@/context/StoreContext";
import { applySelectDiscount, formatCurrency } from "@/lib/utils";
import { Deal } from "@/types/deal";

export function CompareBar() {
  const {
    compareSlugs,
    toggleCompare,
    clearCompare,
    compareModalOpen,
    setCompareModalOpen,
    isSelectMember,
  } = useStore();

  const deals = compareSlugs
    .map((slug) => getDealBySlug(slug))
    .filter((d): d is Deal => Boolean(d));

  if (deals.length === 0) return null;

  return (
    <>
      {/* Floating Sticky Comparison Tray */}
      <div className="fixed bottom-4 left-1/2 z-40 w-[calc(100%-2rem)] max-w-3xl -translate-x-1/2">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border-hairline bg-surface/95 px-4 py-3 shadow-xl backdrop-blur-xl">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
              <Scale className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
              Compare ({deals.length}/3)
            </span>
            {deals.map((deal) => (
              <span
                key={deal.slug}
                className="inline-flex items-center gap-1.5 rounded-lg border border-border-hairline bg-canvas px-2.5 py-1 text-xs font-medium text-ink"
              >
                <span>{deal.name}</span>
                <button
                  type="button"
                  onClick={() => toggleCompare(deal.slug)}
                  aria-label={`Remove ${deal.name} from comparison`}
                  className="text-ink-muted hover:text-ink"
                >
                  <X className="h-3 w-3" />
                </button>
              </span>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={clearCompare}
              className="rounded-lg px-2.5 py-1.5 text-xs font-medium text-ink-muted hover:bg-subtle hover:text-ink"
            >
              Clear
            </button>
            <button
              type="button"
              onClick={() => setCompareModalOpen(true)}
              disabled={deals.length < 2}
              className="inline-flex items-center gap-1.5 rounded-xl bg-ink px-3.5 py-1.5 text-xs font-medium text-canvas transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-45"
            >
              <span>
                {deals.length < 2 ? "Pick 1 more to compare" : "Compare Side-by-Side"}
              </span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Full Side-by-Side Comparison Modal */}
      {compareModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Deal Comparison Matrix"
        >
          <div
            onClick={() => setCompareModalOpen(false)}
            className="fixed inset-0 bg-black/50 backdrop-blur-xs"
          />
          <div className="relative z-10 max-h-[88vh] w-full max-w-5xl overflow-auto rounded-2xl border border-border-hairline bg-surface p-6 shadow-2xl animate-scale-in">
            <div className="mb-5 flex items-center justify-between border-b border-border-hairline pb-4">
              <div>
                <h2 className="text-lg font-semibold text-ink">
                  Side-by-Side Due Diligence Matrix
                </h2>
                <p className="mt-0.5 text-xs text-ink-muted">
                  Comparing verified Dealstra audit pillars, pricing, and compliance posture.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setCompareModalOpen(false)}
                aria-label="Close comparison"
                className="rounded-lg p-1.5 text-ink-muted hover:bg-subtle hover:text-ink"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[600px] border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-border-hairline">
                    <th className="w-44 py-3 pr-4 font-mono text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
                      Metric
                    </th>
                    {deals.map((deal) => (
                      <th key={deal.slug} className="px-4 py-3 align-top">
                        <div className="text-sm font-semibold text-ink">{deal.name}</div>
                        <div className="mt-0.5 font-normal text-ink-muted">{deal.category}</div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-hairline">
                  <tr>
                    <td className="py-3 pr-4 font-medium text-ink-muted">Audit Trust Score</td>
                    {deals.map((deal) => (
                      <td key={deal.slug} className="px-4 py-3">
                        <TrustScoreBadge score={deal.audit.overallScore} size="md" />
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 font-medium text-ink-muted">Entry Lifetime Price</td>
                    {deals.map((deal) => {
                      const price = applySelectDiscount(deal.tiers[0].price, isSelectMember);
                      return (
                        <td key={deal.slug} className="px-4 py-3 font-mono text-sm font-semibold text-ink tabular-nums">
                          {formatCurrency(price)}
                          <span className="ml-1.5 text-[11px] font-normal text-ink-muted">
                            (vs {formatCurrency(deal.tiers[0].retailAnnualValue)}/yr)
                          </span>
                        </td>
                      );
                    })}
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 font-medium text-ink-muted">Recommended Tier</td>
                    {deals.map((deal) => {
                      const rec = deal.tiers.find((t) => t.recommended) ?? deal.tiers[1];
                      const price = applySelectDiscount(rec.price, isSelectMember);
                      return (
                        <td key={deal.slug} className="px-4 py-3">
                          <div className="font-medium text-ink">{rec.name}</div>
                          <div className="font-mono text-ink-muted tabular-nums">
                            {formatCurrency(price)} · {rec.seats}
                          </div>
                        </td>
                      );
                    })}
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 font-medium text-ink-muted">Code &amp; Uptime / KYC</td>
                    {deals.map((deal) => (
                      <td key={deal.slug} className="px-4 py-3 font-mono text-ink tabular-nums">
                        {deal.audit.pillars.codeAndUptime} / {deal.audit.pillars.founderKyc}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 font-medium text-ink-muted">Financial Runway</td>
                    {deals.map((deal) => (
                      <td key={deal.slug} className="px-4 py-3 text-ink">
                        {deal.audit.runwayStatus}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 font-medium text-ink-muted">Verified Uptime SLA</td>
                    {deals.map((deal) => (
                      <td key={deal.slug} className="px-4 py-3 font-mono text-emerald-600 dark:text-emerald-400">
                        {deal.audit.uptimeSla}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 font-medium text-ink-muted">Compliance Posture</td>
                    {deals.map((deal) => (
                      <td key={deal.slug} className="px-4 py-3">
                        <div className="flex flex-wrap gap-1">
                          {deal.audit.complianceBadges.map((badge) => (
                            <span
                              key={badge}
                              className="rounded border border-border-hairline bg-canvas px-1.5 py-0.5 font-mono text-[10px] text-ink"
                            >
                              {badge}
                            </span>
                          ))}
                        </div>
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 font-medium text-ink-muted">Escrow Guarantee</td>
                    {deals.map((deal) => (
                      <td key={deal.slug} className="px-4 py-3">
                        <span className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-300">
                          <ShieldCheck className="h-3.5 w-3.5" />
                          {isSelectMember ? "90 Days" : "60 Days"} 1-Click
                        </span>
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-4 pr-4" />
                    {deals.map((deal) => (
                      <td key={deal.slug} className="px-4 py-4">
                        <Link
                          href={`/deals/${deal.slug}`}
                          onClick={() => setCompareModalOpen(false)}
                          className="inline-flex items-center gap-1.5 rounded-xl bg-ink px-3.5 py-2 text-xs font-medium text-canvas transition-opacity hover:opacity-90"
                        >
                          <span>Inspect Dossier</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
