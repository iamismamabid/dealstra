"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, Check, Heart, Plus, Sparkles } from "lucide-react";
import { DealMockup } from "@/components/DealMockup";
import { SpotlightCard } from "@/components/MotionPrimitives";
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
    <SpotlightCard className="flex flex-col p-3.5">
      {/* Studio Artwork Cover with Overlaid Glass Badges */}
      <div className="relative">
        <Link href={`/deals/${deal.slug}`} className="block">
          <DealMockup
            type={deal.mockupType}
            name={deal.name}
            coverImage={deal.coverImage}
            heroMetric={deal.heroMetric}
            accentHex={deal.accentHex}
            size="card"
          />
        </Link>

        {/* Floating Top-Left Pill */}
        <div className="pointer-events-none absolute top-2.5 left-2.5 flex flex-wrap items-center gap-1.5">
          {deal.editorsChoice ? (
            <span className="inline-flex items-center gap-1 rounded-full border border-amber-400/35 bg-[#05060A]/80 px-2.5 py-0.5 text-[10px] font-semibold text-amber-200 backdrop-blur-md">
              <Sparkles className="h-2.5 w-2.5" />
              Editor&apos;s Pick
            </span>
          ) : (
            <span className="rounded-full border border-white/15 bg-[#05060A]/75 px-2.5 py-0.5 text-[10px] font-medium text-slate-200 backdrop-blur-md">
              {deal.category}
            </span>
          )}
        </div>

        {/* Floating Top-Right Trust + Save */}
        <div className="absolute top-2.5 right-2.5 flex items-center gap-1.5">
          <TrustScoreBadge
            score={deal.audit.overallScore}
            className="border-emerald-400/35 bg-[#05060A]/80 text-emerald-300 backdrop-blur-md dark:bg-[#05060A]/80"
          />
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              toggleSaved(deal.slug);
            }}
            aria-label={isSaved ? `Remove ${deal.name} from saved` : `Save ${deal.name}`}
            className={cn(
              "inline-flex h-6 w-6 items-center justify-center rounded-full border backdrop-blur-md transition-colors",
              isSaved
                ? "border-rose-400/50 bg-rose-500/25 text-rose-300"
                : "border-white/15 bg-[#05060A]/75 text-slate-300 hover:text-white"
            )}
          >
            <Heart className={cn("h-3 w-3", isSaved && "fill-current")} />
          </button>
        </div>
      </div>

      {/* Editorial Body */}
      <div className="mt-4 flex flex-1 flex-col px-1">
        <div className="flex items-center justify-between gap-2 font-mono text-[10px] text-ink-muted">
          <span>{deal.category}</span>
          <span className="tabular-nums">{deal.remainingAllocation} seats left</span>
        </div>

        <Link
          href={`/deals/${deal.slug}`}
          className="group/title mt-1.5 inline-flex items-center justify-between gap-2"
        >
          <h3 className="text-[17px] font-semibold tracking-tight text-ink transition-colors group-hover/title:text-emerald-600 dark:group-hover/title:text-emerald-400">
            {deal.name}
          </h3>
          <ArrowUpRight className="h-4 w-4 shrink-0 text-ink-muted opacity-0 transition-all group-hover/title:translate-x-0.5 group-hover/title:-translate-y-0.5 group-hover/title:opacity-100" />
        </Link>

        <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-ink-muted">
          {deal.tagline}
        </p>

        {/* Subtle Metadata Chips */}
        <div className="mt-3 flex flex-wrap items-center gap-1.5">
          {deal.audit.complianceBadges.slice(0, 2).map((badge) => (
            <span
              key={badge}
              className="rounded-md border border-border-hairline bg-subtle/60 px-2 py-0.5 font-mono text-[10px] text-ink-muted"
            >
              {badge}
            </span>
          ))}
          <span className="rounded-md border border-border-hairline bg-subtle/60 px-2 py-0.5 font-mono text-[10px] text-emerald-600 dark:text-emerald-400">
            {deal.audit.uptimeSla} SLA
          </span>
        </div>

        {/* Footer Price & Actions */}
        <div className="mt-4 flex items-end justify-between border-t border-border-hairline pt-3.5 pb-0.5">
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
                "inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-[11px] font-medium transition-colors",
                isComparing
                  ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                  : "border-border-hairline bg-canvas/70 text-ink-muted hover:border-ink/25 hover:text-ink"
              )}
            >
              {isComparing ? <Check className="h-3 w-3" /> : <Plus className="h-3 w-3" />}
              <span>{isComparing ? "Comparing" : "Compare"}</span>
            </button>

            <Link
              href={`/deals/${deal.slug}`}
              className="inline-flex items-center rounded-lg bg-ink px-3 py-1.5 text-[11px] font-semibold text-canvas transition-opacity hover:opacity-90"
            >
              Inspect
            </Link>
          </div>
        </div>
      </div>
    </SpotlightCard>
  );
}
