"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, Check, Heart, Plus, Sparkles } from "lucide-react";
import { DealMockup } from "@/components/DealMockup";
import { TrustScoreBadge } from "@/components/TrustScoreBadge";
import { useStore } from "@/context/StoreContext";
import { applySelectDiscount, cn, formatCurrency } from "@/lib/utils";
import { Deal } from "@/types/deal";

interface DealCardProps {
  deal: Deal;
}

export function DealCard({ deal }: DealCardProps) {
  const { isSelectMember, compareSlugs, toggleCompare, savedSlugs, toggleSaved } = useStore();

  const entryTier = deal.tiers[0];
  const isComparing = compareSlugs.includes(deal.slug);
  const isSaved = savedSlugs.includes(deal.slug);
  const effectivePrice = applySelectDiscount(entryTier.price, isSelectMember);

  return (
    <article className="group relative flex flex-col rounded-2xl border border-border-hairline bg-surface p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-ink/20 hover:shadow-[0_12px_36px_-16px_rgba(11,15,23,0.14)] dark:hover:shadow-[0_12px_36px_-16px_rgba(0,0,0,0.65)]">
      {/* Top Meta Bar */}
      <div className="mb-3 flex items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-1.5">
          <span className="truncate rounded-md border border-border-hairline bg-subtle px-2 py-0.5 text-[11px] font-medium text-ink-muted">
            {deal.category}
          </span>
          {deal.editorsChoice && (
            <span className="inline-flex shrink-0 items-center gap-1 rounded-md border border-amber-600/20 bg-amber-50 px-1.5 py-0.5 text-[10px] font-semibold text-amber-800 dark:border-amber-500/30 dark:bg-amber-950/40 dark:text-amber-300">
              <Sparkles className="h-2.5 w-2.5" />
              Editor&apos;s Pick
            </span>
          )}
        </div>

        <div className="flex shrink-0 items-center gap-1.5">
          <TrustScoreBadge score={deal.audit.overallScore} />
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              toggleSaved(deal.slug);
            }}
            aria-label={isSaved ? `Remove ${deal.name} from saved` : `Save ${deal.name}`}
            className={cn(
              "inline-flex h-6 w-6 items-center justify-center rounded-full border transition-colors",
              isSaved
                ? "border-rose-500/30 bg-rose-500/10 text-rose-600 dark:text-rose-400"
                : "border-border-hairline bg-canvas text-ink-muted hover:text-ink"
            )}
          >
            <Heart className={cn("h-3 w-3", isSaved && "fill-current")} />
          </button>
        </div>
      </div>

      {/* Interactive-Style SaaS UI Preview */}
      <Link href={`/deals/${deal.slug}`} className="block">
        <DealMockup
          type={deal.mockupType}
          name={deal.name}
          accentHex={deal.accentHex}
          size="card"
          className="transition-transform duration-300 group-hover:scale-[1.01]"
        />
      </Link>

      {/* Body Copy */}
      <div className="mt-4 flex flex-1 flex-col">
        <Link href={`/deals/${deal.slug}`} className="group/title inline-flex items-center justify-between gap-2">
          <h3 className="text-base font-semibold tracking-tight text-ink transition-colors group-hover/title:text-emerald-700 dark:group-hover/title:text-emerald-400">
            {deal.name}
          </h3>
          <ArrowUpRight className="h-4 w-4 shrink-0 text-ink-muted opacity-0 transition-all group-hover/title:translate-x-0.5 group-hover/title:-translate-y-0.5 group-hover/title:opacity-100" />
        </Link>

        <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-ink-muted">
          {deal.tagline}
        </p>

        {/* Compliance & Telemetry Chips */}
        <div className="mt-3 flex flex-wrap items-center gap-1.5">
          <span className="rounded border border-border-hairline bg-canvas px-1.5 py-0.5 font-mono text-[10px] text-ink-muted">
            {deal.audit.complianceBadges[0]}
          </span>
          <span className="rounded border border-border-hairline bg-canvas px-1.5 py-0.5 font-mono text-[10px] text-ink-muted">
            {deal.audit.uptimeSla} SLA
          </span>
          <span className="rounded border border-border-hairline bg-canvas px-1.5 py-0.5 font-mono text-[10px] text-ink-muted tabular-nums">
            {deal.remainingAllocation} left
          </span>
        </div>

        {/* Footer Price + Compare */}
        <div className="mt-4 flex items-end justify-between border-t border-border-hairline pt-3.5">
          <div>
            <div className="flex items-baseline gap-1.5">
              <span className="font-mono text-lg font-semibold tracking-tight text-ink tabular-nums">
                {formatCurrency(effectivePrice)}
              </span>
              {isSelectMember && (
                <span className="font-mono text-xs text-ink-muted line-through tabular-nums">
                  {formatCurrency(entryTier.price)}
                </span>
              )}
              <span className="text-[11px] font-medium text-ink-muted">lifetime</span>
            </div>
            <div className="font-mono text-[10px] text-ink-muted tabular-nums">
              vs {formatCurrency(entryTier.retailAnnualValue)}/yr retail
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => toggleCompare(deal.slug)}
              className={cn(
                "inline-flex items-center gap-1 rounded-lg border px-2 py-1.5 text-[11px] font-medium transition-colors",
                isComparing
                  ? "border-emerald-600/30 bg-emerald-50 text-emerald-700 dark:border-emerald-500/40 dark:bg-emerald-950/50 dark:text-emerald-300"
                  : "border-border-hairline bg-canvas text-ink-muted hover:border-ink/25 hover:text-ink"
              )}
            >
              {isComparing ? <Check className="h-3 w-3" /> : <Plus className="h-3 w-3" />}
              <span>{isComparing ? "Comparing" : "Compare"}</span>
            </button>

            <Link
              href={`/deals/${deal.slug}`}
              className="inline-flex items-center rounded-lg bg-ink px-2.5 py-1.5 text-[11px] font-medium text-canvas transition-opacity hover:opacity-90"
            >
              Inspect
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
