"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  Check,
  CheckCircle2,
  Filter,
  Lock,
  Search,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  X,
} from "lucide-react";
import { DealCard } from "@/components/DealCard";
import { DealMockup } from "@/components/DealMockup";
import { TrustScoreBadge } from "@/components/TrustScoreBadge";
import { DEAL_CATEGORIES, DEALS } from "@/data/deals";
import { useStore } from "@/context/StoreContext";
import { applySelectDiscount, cn, formatCurrency } from "@/lib/utils";
import { DealCategory } from "@/types/deal";

type QuickFilter = "all" | "elite" | "soc2" | "under75" | "saved";
type SortOption = "featured" | "trust" | "price-asc" | "savings";

export function HomeClient() {
  const { isSelectMember, toggleSelectMember, savedSlugs, addToCart } = useStore();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<DealCategory | "All">("All");
  const [quickFilter, setQuickFilter] = useState<QuickFilter>("all");
  const [sortBy, setSortBy] = useState<SortOption>("featured");

  const spotlightDeal = DEALS.find((d) => d.spotlight) ?? DEALS[0];
  const spotlightTier1 = spotlightDeal.tiers[0];
  const spotlightTier2 = spotlightDeal.tiers[1] ?? spotlightDeal.tiers[0];
  const spotlightPrice = applySelectDiscount(spotlightTier1.price, isSelectMember);

  const filteredDeals = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const list = DEALS.filter((deal) => {
      if (selectedCategory !== "All" && deal.category !== selectedCategory) return false;
      if (quickFilter === "elite" && deal.audit.overallScore < 96) return false;
      if (
        quickFilter === "soc2" &&
        !deal.audit.complianceBadges.some((b) => b.toLowerCase().includes("soc2"))
      ) {
        return false;
      }
      if (quickFilter === "under75" && deal.tiers[0].price > 75) return false;
      if (quickFilter === "saved" && !savedSlugs.includes(deal.slug)) return false;

      if (!q) return true;
      return (
        deal.name.toLowerCase().includes(q) ||
        deal.tagline.toLowerCase().includes(q) ||
        deal.category.toLowerCase().includes(q) ||
        deal.audit.complianceBadges.some((b) => b.toLowerCase().includes(q))
      );
    });

    return [...list].sort((a, b) => {
      if (sortBy === "trust") return b.audit.overallScore - a.audit.overallScore;
      if (sortBy === "price-asc") return a.tiers[0].price - b.tiers[0].price;
      if (sortBy === "savings") {
        const savA = a.tiers[0].retailAnnualValue - a.tiers[0].price;
        const savB = b.tiers[0].retailAnnualValue - b.tiers[0].price;
        return savB - savA;
      }
      // Featured keeps spotlight and editor's choice first
      const scoreA = (a.spotlight ? 2 : 0) + (a.editorsChoice ? 1 : 0);
      const scoreB = (b.spotlight ? 2 : 0) + (b.editorsChoice ? 1 : 0);
      return scoreB - scoreA || b.audit.overallScore - a.audit.overallScore;
    });
  }, [searchQuery, selectedCategory, quickFilter, sortBy, savedSlugs]);

  const resetFilters = () => {
    setSearchQuery("");
    setSelectedCategory("All");
    setQuickFilter("all");
    setSortBy("featured");
  };

  return (
    <div>
      {/* 1. Editorial Luxury Hero */}
      <section className="relative overflow-hidden border-b border-border-hairline bg-editorial-grid">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(16,185,129,0.08),transparent_62%)] dark:bg-[radial-gradient(ellipse_at_top,rgba(16,185,129,0.12),transparent_62%)]"
        />

        <div className="relative mx-auto max-w-7xl px-4 pt-16 pb-16 sm:px-6 sm:pt-24 sm:pb-20 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-600/20 bg-surface/90 px-3.5 py-1.5 text-xs font-medium text-ink shadow-xs backdrop-blur-md dark:border-emerald-500/30">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              <span>Q4 2026 Cohort Open</span>
              <span className="text-ink-muted">·</span>
              <span className="font-mono text-[11px] text-emerald-700 dark:text-emerald-300">
                4.1% Acceptance Rate
              </span>
            </div>

            <h1 className="mt-7 font-serif text-5xl leading-[1.03] tracking-tight text-ink sm:text-6xl lg:text-[4.25rem]">
              Own extraordinary software.{" "}
              <span className="block italic text-ink-muted">
                Forever, without the gamble.
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
              Dealstra is the institutional lifetime SaaS exchange. No noisy countdown timers or
              unvetted coupon bloat — just flagship tools independently audited for runway, code
              uptime, and founder KYC, backed by automated 60-day Escrow refunds.
            </p>

            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href="#catalog"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-ink px-6 py-3.5 text-sm font-medium text-canvas shadow-sm transition-opacity hover:opacity-90 sm:w-auto"
              >
                <span>Explore Audited Deals</span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <Link
                href="/trust"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-border-hairline bg-surface px-6 py-3.5 text-sm font-medium text-ink transition-colors hover:border-ink/25 sm:w-auto"
              >
                <ShieldCheck className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                <span>Read Our 5-Step Audit</span>
              </Link>
              <Link
                href="/partners"
                className="inline-flex items-center gap-1 px-3 py-2 text-xs font-medium text-ink-muted transition-colors hover:text-ink"
              >
                <span>For SaaS Founders (75% Split)</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            {/* Institutional Trust Strip */}
            <div className="mt-12 grid grid-cols-2 gap-3 border-t border-border-hairline pt-8 text-left sm:grid-cols-4">
              {[
                { label: "Founder KYC Verified", detail: "Live registry & identity check" },
                { label: "Segregated Escrow", detail: "True 1-click 60d refunds" },
                { label: "Abandonware Pledge", detail: "12-mo Vault replacement credit" },
                { label: "75/25 Creator Payout", detail: "Zero brand-diluting discounts" },
              ].map((item) => (
                <div key={item.label} className="rounded-xl border border-border-hairline bg-surface/80 p-3 backdrop-blur-xs">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-ink">
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                    <span>{item.label}</span>
                  </div>
                  <div className="mt-1 text-[11px] text-ink-muted">{item.detail}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. Editorial Spotlight Deal of the Week */}
      <section className="mx-auto max-w-7xl px-4 pt-14 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-3xl border border-border-hairline bg-surface p-6 shadow-xs sm:p-8 lg:p-10">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-600/25 bg-amber-50 px-3 py-1 text-[11px] font-semibold text-amber-800 dark:border-amber-500/30 dark:bg-amber-950/40 dark:text-amber-300">
                  <Award className="h-3.5 w-3.5" />
                  Spotlight Deal of the Week
                </span>
                <TrustScoreBadge score={spotlightDeal.audit.overallScore} size="md" />
                <span className="font-mono text-[11px] text-ink-muted">
                  {spotlightDeal.audit.auditId}
                </span>
              </div>

              <h2 className="mt-4 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
                {spotlightDeal.name}
              </h2>
              <p className="mt-2.5 text-base leading-relaxed text-ink-muted">
                {spotlightDeal.tagline}
              </p>

              <div className="mt-5 grid grid-cols-3 gap-3">
                <div className="rounded-xl border border-border-hairline bg-canvas p-3">
                  <div className="text-[11px] text-ink-muted">Uptime SLA</div>
                  <div className="mt-0.5 font-mono text-sm font-semibold text-emerald-600 dark:text-emerald-400">
                    {spotlightDeal.audit.uptimeSla}
                  </div>
                </div>
                <div className="rounded-xl border border-border-hairline bg-canvas p-3">
                  <div className="text-[11px] text-ink-muted">Verified Runway</div>
                  <div className="mt-0.5 text-xs font-semibold text-ink">34 Months</div>
                </div>
                <div className="rounded-xl border border-border-hairline bg-canvas p-3">
                  <div className="text-[11px] text-ink-muted">Compliance</div>
                  <div className="mt-0.5 font-mono text-xs font-semibold text-ink">SOC2 II</div>
                </div>
              </div>

              {/* Allocation Progress */}
              <div className="mt-5">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-ink-muted">Capped Cohort Allocation</span>
                  <span className="font-mono font-medium text-ink tabular-nums">
                    {spotlightDeal.remainingAllocation} of {spotlightDeal.totalAllocation} seats left
                  </span>
                </div>
                <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-subtle">
                  <div
                    className="h-full rounded-full bg-emerald-600 dark:bg-emerald-400"
                    style={{
                      width: `${Math.round(
                        ((spotlightDeal.totalAllocation - spotlightDeal.remainingAllocation) /
                          spotlightDeal.totalAllocation) *
                          100
                      )}%`,
                    }}
                  />
                </div>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link
                  href={`/deals/${spotlightDeal.slug}`}
                  className="inline-flex items-center gap-2 rounded-xl bg-ink px-5 py-3 text-sm font-medium text-canvas transition-opacity hover:opacity-90"
                >
                  <span>Inspect Dossier &amp; Tiers</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>

                <button
                  type="button"
                  onClick={() => addToCart(spotlightDeal.slug, spotlightTier2.id, true)}
                  className="inline-flex items-center gap-2 rounded-xl border border-border-hairline bg-canvas px-4 py-3 text-sm font-medium text-ink transition-colors hover:border-ink/30"
                >
                  <span>
                    Quick Add Tier 2 ({formatCurrency(applySelectDiscount(spotlightTier2.price, isSelectMember))})
                  </span>
                </button>

                <div className="ml-auto text-right">
                  <div className="font-mono text-xl font-semibold text-ink tabular-nums">
                    From {formatCurrency(spotlightPrice)}
                  </div>
                  <div className="font-mono text-[11px] text-ink-muted tabular-nums">
                    vs {formatCurrency(spotlightTier1.retailAnnualValue)}/yr retail
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <DealMockup
                type={spotlightDeal.mockupType}
                name={spotlightDeal.name}
                accentHex={spotlightDeal.accentHex}
                size="hero"
              />
              <div className="mt-3 flex items-center justify-between rounded-xl border border-border-hairline bg-canvas px-4 py-2.5 text-xs">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-ink font-mono text-[11px] font-semibold text-canvas">
                    {spotlightDeal.audit.founder.initials}
                  </span>
                  <div>
                    <span className="font-semibold text-ink">
                      {spotlightDeal.audit.founder.name}
                    </span>
                    <span className="text-ink-muted">
                      {" "}
                      · {spotlightDeal.audit.founder.previousExits}
                    </span>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 font-mono text-[10px] text-emerald-600 dark:text-emerald-400">
                  <CheckCircle2 className="h-3 w-3" />
                  KYC Verified
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Curated Marketplace Catalog */}
      <section id="catalog" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
              Audited Cohort Inventory
            </div>
            <h2 className="mt-1.5 text-3xl font-semibold tracking-tight text-ink">
              Curated Lifetime Software
            </h2>
            <p className="mt-1 text-sm text-ink-muted">
              Every listed tool scored 93+ across technical resilience, founder verification, and
              runway.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <label htmlFor="sort-deals" className="sr-only">
              Sort deals
            </label>
            <select
              id="sort-deals"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="rounded-xl border border-border-hairline bg-surface px-3.5 py-2 text-xs font-medium text-ink focus:border-ink focus:outline-none"
            >
              <option value="featured">Sort: Featured Cohort</option>
              <option value="trust">Sort: Highest Trust Score</option>
              <option value="price-asc">Sort: Lowest Entry Price</option>
              <option value="savings">Sort: Highest Annual Savings</option>
            </select>
          </div>
        </div>

        {/* Search & Filter Bar */}
        <div className="mt-7 space-y-3">
          <div className="flex flex-col gap-3 md:flex-row">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-ink-muted" />
              <input
                id="catalog-search"
                name="catalogSearch"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by tool name, workflow, SOC2 compliance, or category..."
                className="w-full rounded-xl border border-border-hairline bg-surface py-2.5 pr-9 pl-10 text-sm text-ink placeholder:text-ink-muted focus:border-ink focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search"
                  className="absolute top-1/2 right-3 -translate-y-1/2 rounded p-0.5 text-ink-muted hover:text-ink"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {(
                [
                  { id: "all", label: "All Audited" },
                  { id: "elite", label: "96+ Elite Trust" },
                  { id: "soc2", label: "SOC2 Type II" },
                  { id: "under75", label: "Under $75" },
                  { id: "saved", label: `Saved (${savedSlugs.length})` },
                ] as { id: QuickFilter; label: string }[]
              ).map((pill) => (
                <button
                  key={pill.id}
                  type="button"
                  onClick={() => setQuickFilter(pill.id)}
                  className={cn(
                    "inline-flex items-center gap-1 rounded-xl border px-3 py-2 text-xs font-medium transition-colors",
                    quickFilter === pill.id
                      ? "border-ink bg-ink text-canvas"
                      : "border-border-hairline bg-surface text-ink-muted hover:border-ink/25 hover:text-ink"
                  )}
                >
                  {pill.id === "elite" && <Filter className="h-3 w-3" />}
                  <span>{pill.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Category Tabs */}
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setSelectedCategory("All")}
              className={cn(
                "rounded-lg px-3 py-1.5 text-xs font-medium transition-colors",
                selectedCategory === "All"
                  ? "bg-subtle text-ink ring-1 ring-border-hairline"
                  : "text-ink-muted hover:bg-subtle/60 hover:text-ink"
              )}
            >
              All Categories ({DEALS.length})
            </button>
            {DEAL_CATEGORIES.map((cat) => {
              const count = DEALS.filter((d) => d.category === cat).length;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={cn(
                    "rounded-lg px-3 py-1.5 text-xs font-medium transition-colors",
                    selectedCategory === cat
                      ? "bg-subtle text-ink ring-1 ring-border-hairline"
                      : "text-ink-muted hover:bg-subtle/60 hover:text-ink"
                  )}
                >
                  {cat} ({count})
                </button>
              );
            })}
          </div>
        </div>

        {/* Deals Grid */}
        {filteredDeals.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-border-hairline bg-surface p-12 text-center">
            <h3 className="text-base font-semibold text-ink">No matching deals found</h3>
            <p className="mt-1.5 text-xs text-ink-muted">
              Try widening your Trust Score filter or clearing your search query.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-4 rounded-xl bg-ink px-4 py-2 text-xs font-medium text-canvas"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filteredDeals.map((deal) => (
              <DealCard key={deal.slug} deal={deal} />
            ))}
          </div>
        )}
      </section>

      {/* 4. Dealstra vs AppSumo & Dealify Comparison Matrix */}
      <section className="border-y border-border-hairline bg-surface py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
              Institutional Standard vs Legacy Coupon Sites
            </div>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-ink">
              Why senior buyers and SaaS founders switch to Dealstra
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
              Legacy deal marketplaces optimize for high-volume discounts and urgency banners.
              Dealstra optimizes for long-term software longevity, buyer protection, and founder
              brand equity.
            </p>
          </div>

          <div className="mt-8 overflow-x-auto rounded-2xl border border-border-hairline bg-canvas">
            <table className="w-full min-w-[680px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-border-hairline">
                  <th className="w-56 px-5 py-4 font-mono text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
                    Standard
                  </th>
                  <th className="bg-emerald-50/70 px-5 py-4 dark:bg-emerald-950/25">
                    <div className="flex items-center gap-2 text-sm font-semibold text-ink">
                      <ShieldCheck className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                      <span>Dealstra</span>
                    </div>
                  </th>
                  <th className="px-5 py-4 text-sm font-medium text-ink-muted">AppSumo</th>
                  <th className="px-5 py-4 text-sm font-medium text-ink-muted">Dealify</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-hairline text-xs">
                {[
                  {
                    metric: "Product Vetting Rigor",
                    dealstra: "4.1% accepted · 5-pillar code, uptime & runway audit",
                    appsumo: "High-volume catalog; variable vetting depth",
                    dealify: "Lightweight intake; minimal financial checks",
                  },
                  {
                    metric: "Refund Mechanism",
                    dealstra: "Automated 1-click Escrow Vault (60d / 90d Select)",
                    appsumo: "Support-ticket review queue",
                    dealify: "Manual vendor/support approval",
                  },
                  {
                    metric: "Founder Revenue Split",
                    dealstra: "75% Creator-First Payouts + Zero Listing Fee",
                    appsumo: "Typically 30%–45% net on promoted launches",
                    dealify: "Steep promotional commission cuts",
                  },
                  {
                    metric: "Brand & Product Presentation",
                    dealstra: "Editorial Apple/Stripe showcase · zero cheap hype",
                    appsumo: "Aggressive yellow promo banners & urgency badges",
                    dealify: "Discount-aggregator layout",
                  },
                  {
                    metric: "Abandonware Protection",
                    dealstra: "12-Month Vault Replacement Credit Pledge",
                    appsumo: "No coverage after 60-day window closes",
                    dealify: "Buyer assumes post-sale shutdown risk",
                  },
                  {
                    metric: "Founder Identity KYC",
                    dealstra: "100% Corporate Registry & Founder Verified",
                    appsumo: "Basic merchant verification",
                    dealify: "Unpublished",
                  },
                ].map((row) => (
                  <tr key={row.metric}>
                    <td className="px-5 py-4 font-medium text-ink">{row.metric}</td>
                    <td className="bg-emerald-50/45 px-5 py-4 font-medium text-ink dark:bg-emerald-950/15">
                      <span className="inline-flex items-start gap-2">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                        <span>{row.dealstra}</span>
                      </span>
                    </td>
                    <td className="px-5 py-4 text-ink-muted">{row.appsumo}</td>
                    <td className="px-5 py-4 text-ink-muted">{row.dealify}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 5. 5-Step Vetting Protocol Bento */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
              How Every Tool Earns a Dossier
            </div>
            <h2 className="mt-1.5 text-3xl font-semibold tracking-tight text-ink">
              The 5-Step Vetting Protocol
            </h2>
          </div>
          <Link
            href="/trust"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-ink hover:underline"
          >
            <span>Explore full audit rubric &amp; Escrow mechanics</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-5">
          {[
            {
              step: "01",
              title: "Code & Uptime Stress Test",
              desc: "72-hour webhook & API chaos benchmarking plus 90-day historical uptime telemetry.",
            },
            {
              step: "02",
              title: "Founder Identity KYC",
              desc: "Corporate incorporation checks, founder track record review, and live engineering walkthrough.",
            },
            {
              step: "03",
              title: "Financial Runway Audit",
              desc: "Unit economics & infrastructure burn verification ensuring sustainable lifetime seat servicing.",
            },
            {
              step: "04",
              title: "Security & Privacy QA",
              desc: "Verification of TLS, tenant encryption, GDPR compliance, and zero-training AI commitments.",
            },
            {
              step: "05",
              title: "Escrow Vault Lock",
              desc: "Proceeds stay in segregated escrow so buyers get genuine 1-click 60-day refunds.",
            },
          ].map((item) => (
            <div
              key={item.step}
              className="flex flex-col justify-between rounded-2xl border border-border-hairline bg-surface p-5"
            >
              <div>
                <span className="font-mono text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                  STEP {item.step}
                </span>
                <h3 className="mt-2.5 text-sm font-semibold text-ink">{item.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-ink-muted">{item.desc}</p>
              </div>
              <div className="mt-4 h-px w-10 bg-emerald-500/40" />
            </div>
          ))}
        </div>
      </section>

      {/* 6. Dual Social Proof: Buyers & Founders */}
      <section className="border-t border-border-hairline bg-surface py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            {/* For Buyers */}
            <div className="rounded-2xl border border-border-hairline bg-canvas p-6 sm:p-8">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                  Verified Buyers
                </span>
                <Lock className="h-4 w-4 text-ink-muted" />
              </div>
              <blockquote className="mt-4 text-lg leading-relaxed font-medium text-ink">
                &ldquo;We stopped buying software on discount sites after two tools shut down in six
                months. Seeing Veltrix&apos;s runway dossier and SOC2 audit gave our security team
                instant confidence — we saved $6,400/yr in one checkout.&rdquo;
              </blockquote>
              <div className="mt-6 flex items-center justify-between border-t border-border-hairline pt-4 text-xs">
                <div>
                  <div className="font-semibold text-ink">Marcus Vance</div>
                  <div className="text-ink-muted">VP Engineering · Northstar Logistics</div>
                </div>
                <span className="rounded-full border border-emerald-600/20 bg-emerald-50 px-2.5 py-1 font-mono text-[10px] text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-950/50 dark:text-emerald-300">
                  Verified Tier 2 Owner
                </span>
              </div>
            </div>

            {/* For SaaS Founders */}
            <div className="rounded-2xl border border-border-hairline bg-canvas p-6 sm:p-8">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-amber-700 dark:text-amber-300">
                  SaaS Founder Partners
                </span>
                <TrendingUp className="h-4 w-4 text-ink-muted" />
              </div>
              <blockquote className="mt-4 text-lg leading-relaxed font-medium text-ink">
                &ldquo;Other deal sites wanted 65% of revenue and plastered yellow flash banners over
                our brand. Dealstra presented Chronicle Studio like an Apple keynote, paid 75%, and
                19% of cohort buyers upgraded to custom enterprise plans within 6 months.&rdquo;
              </blockquote>
              <div className="mt-6 flex items-center justify-between border-t border-border-hairline pt-4 text-xs">
                <div>
                  <div className="font-semibold text-ink">Clara Beaumont</div>
                  <div className="text-ink-muted">Founder · Chronicle Studio ($1.8M ARR)</div>
                </div>
                <Link
                  href="/partners"
                  className="inline-flex items-center gap-1 font-medium text-ink hover:underline"
                >
                  <span>Apply as Partner</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Dealstra Select Editorial Banner */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-amber-500/30 bg-[#0B0F17] p-8 text-[#F8FAFC] shadow-xl sm:p-10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-amber-500/15 blur-3xl"
          />
          <div className="relative flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/30 bg-amber-500/10 px-3 py-1 font-mono text-[11px] font-semibold text-amber-300">
                <Sparkles className="h-3.5 w-3.5" />
                DEALSTRA SELECT · $129 / YEAR
              </div>
              <h2 className="mt-4 font-serif text-3xl tracking-tight sm:text-4xl">
                Private allocation access &amp;{" "}
                <span className="italic text-amber-300">10% off every cohort forever.</span>
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                Includes instant 10% savings across all lifetime tiers, extended 90-day Escrow
                protection, 48-hour early cohort access before capped seats sell out, and priority
                concierge SaaS requests.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={toggleSelectMember}
                className="inline-flex items-center gap-2 rounded-xl bg-amber-400 px-5 py-3 text-sm font-semibold text-[#0B0F17] transition-opacity hover:opacity-90"
              >
                <Sparkles className="h-4 w-4" />
                <span>
                  {isSelectMember ? "Select Pass Active (-10% Live)" : "Preview Select (-10% Live)"}
                </span>
              </button>
              <Link
                href="/membership"
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-white/10"
              >
                <span>Calculate ROI</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
