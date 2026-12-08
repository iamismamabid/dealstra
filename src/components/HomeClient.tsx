"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Award,
  Check,
  CheckCircle2,
  Crown,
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
import {
  Reveal,
  SpotlightCard,
  StaggerContainer,
  StaggerItem,
} from "@/components/MotionPrimitives";
import { TrustScoreBadge } from "@/components/TrustScoreBadge";
import { DEAL_CATEGORIES, DEALS } from "@/data/deals";
import { useStore } from "@/context/StoreContext";
import { applySelectDiscount, cn, formatCurrency } from "@/lib/utils";
import { DealCategory } from "@/types/deal";

type QuickFilter = "all" | "elite" | "soc2" | "under75" | "saved";
type SortOption = "featured" | "trust" | "price-asc" | "savings";

const PARTNER_LOGOS = [
  "NORTHSTAR",
  "KESTREL",
  "VERIDIAN",
  "BOREAL AI",
  "ATELIER",
  "RAILBRIDGE",
];

const AUDIENCE_PILLS: { label: string; category: DealCategory | "All" }[] = [
  { label: "SAAS FOUNDERS", category: "AI & Automation" },
  { label: "DIGITAL AGENCIES", category: "Design & Creative" },
  { label: "PRODUCT & ENG TEAMS", category: "Developer & API" },
  { label: "REVENUE & OPS TEAMS", category: "Revenue & CRM" },
];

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
      {/* 1. Crisp Pure-White High-Trust Hero (with Warm Tangerine CTA & Indigo Pills) */}
      <section className="relative overflow-hidden border-b border-border-hairline bg-cinema-glow">
        <div
          aria-hidden="true"
          className="bg-dot-matrix pointer-events-none absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_80%)]"
        />

        <div className="relative mx-auto max-w-7xl px-4 pt-12 pb-14 sm:px-6 sm:pt-16 sm:pb-20 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Copy Column */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6"
            >
              <div className="pill-indigo inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-semibold">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                <span>Q4 2026 Private Cohort</span>
                <span className="opacity-50">·</span>
                <span className="font-mono text-[11px]">4.1% Audited Acceptance</span>
              </div>

              <h1 className="mt-5 font-serif text-5xl leading-[1.03] tracking-tight text-ink sm:text-6xl lg:text-[4.25rem]">
                Software built to last.{" "}
                <span className="block italic text-champagne-gradient">Owned forever.</span>
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-muted sm:text-[17px]">
                The high-trust lifetime software exchange. No countdown hype or unvetted coupon
                bloat — every tool is stress-tested for financial runway, uptime SLA, and founder
                KYC, backed by automated 60-day Escrow refunds.
              </p>

              {/* Signature Tangerine-Orange Gradient CTA + Clean Secondary */}
              <div className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
                <a
                  href="#catalog"
                  className="btn-orange-cta inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold transition-all hover:-translate-y-0.5"
                >
                  <span>Explore Curated Deals</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
                <Link
                  href="/trust"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-border-hairline bg-surface px-6 py-3.5 text-sm font-semibold text-ink shadow-xs transition-colors hover:border-ink/25"
                >
                  <ShieldCheck className="h-4 w-4 text-emerald-500" />
                  <span>Inspect 5-Step Audit</span>
                </Link>
              </div>

              {/* Quick Jump Anchor Row */}
              <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-ink-muted">
                <span className="font-mono text-[10px] font-semibold tracking-wider uppercase">
                  Quick jump:
                </span>
                <a href="#catalog" className="font-medium text-ink hover:text-[#4338CA] dark:hover:text-indigo-300">
                  Curated Catalog
                </a>
                <span>·</span>
                <a href="#spotlight" className="font-medium text-ink hover:text-[#4338CA] dark:hover:text-indigo-300">
                  Spotlight Dossier
                </a>
                <span>·</span>
                <a href="#compare-platforms" className="font-medium text-ink hover:text-[#4338CA] dark:hover:text-indigo-300">
                  Compare vs AppSumo
                </a>
                <span>·</span>
                <Link href="/partners" className="font-medium text-[#4338CA] hover:underline dark:text-indigo-300">
                  Partner 75% Split
                </Link>
              </div>

              {/* Clean Architectural 3-Metric Row */}
              <div className="mt-8 grid grid-cols-3 divide-x divide-border-hairline border-t border-border-hairline pt-6">
                <div className="pr-4">
                  <div className="font-mono text-xl font-semibold text-ink tabular-nums sm:text-2xl">
                    $4.8M+
                  </div>
                  <div className="mt-0.5 text-[11px] text-ink-muted">Escrow Protected</div>
                </div>
                <div className="px-4">
                  <div className="font-mono text-xl font-semibold text-emerald-600 tabular-nums dark:text-emerald-400 sm:text-2xl">
                    99.4%
                  </div>
                  <div className="mt-0.5 text-[11px] text-ink-muted">24-Mo Survival Rate</div>
                </div>
                <div className="pl-4">
                  <div className="font-mono text-xl font-semibold text-ink tabular-nums sm:text-2xl">
                    75 / 25
                  </div>
                  <div className="mt-0.5 text-[11px] text-ink-muted">Creator Payout Split</div>
                </div>
              </div>
            </motion.div>

            {/* Right Interactive Keynote Vault Stage */}
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="relative lg:col-span-6"
            >
              <div className="glass-panel relative overflow-hidden rounded-3xl p-2.5 sm:p-3">
                <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-white/10 bg-[#05060A]">
                  <Image
                    src="/images/hero-vault.jpg"
                    alt="Dealstra crystal and obsidian institutional software vault"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#05060A]/85 via-transparent to-[#05060A]/25"
                  />

                  <div className="absolute top-3 left-3 flex items-center gap-2 rounded-full border border-white/15 bg-[#05060A]/80 px-3 py-1.5 backdrop-blur-md">
                    <Lock className="h-3 w-3 text-emerald-400" />
                    <span className="font-mono text-[10px] font-medium text-slate-100">
                      SEGREGATED ESCROW · 60D REFUND
                    </span>
                  </div>

                  <div className="absolute inset-x-3 bottom-3 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/15 bg-[#05060A]/85 p-3 backdrop-blur-xl">
                    <div className="flex items-center gap-3">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-emerald-400/35 bg-emerald-500/20 font-mono text-xs font-semibold text-emerald-300">
                        98
                      </span>
                      <div>
                        <div className="flex items-center gap-2 text-xs font-semibold text-white">
                          <span>{spotlightDeal.name}</span>
                          <span className="rounded bg-amber-400/20 px-1.5 py-0.5 font-mono text-[9px] text-amber-200">
                            SPOTLIGHT
                          </span>
                        </div>
                        <div className="mt-0.5 font-mono text-[10px] text-slate-300">
                          From {formatCurrency(spotlightPrice)} lifetime ·{" "}
                          {spotlightDeal.remainingAllocation} seats left
                        </div>
                      </div>
                    </div>

                    <Link
                      href={`/deals/${spotlightDeal.slug}`}
                      className="btn-orange-cta inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-[11px] font-semibold transition-opacity"
                    >
                      <span>Inspect</span>
                      <ArrowRight className="h-3 w-3" />
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Emerald Checkmark Trust Badges + Soft Indigo-Blue Audience Pills (Reference System) */}
          <div className="mt-10 space-y-5 border-t border-border-hairline pt-7">
            <div className="flex flex-wrap items-center justify-center gap-3">
              {[
                "100% Founder KYC Verified",
                "60-Day Automated Escrow",
                "No-Abandonware Pledge",
                "Zero Recurring Renewals",
              ].map((badge) => (
                <span
                  key={badge}
                  className="inline-flex items-center gap-1.5 rounded-full border border-border-hairline bg-subtle px-3.5 py-1.5 text-xs font-medium text-ink"
                >
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
                  <span>{badge}</span>
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2">
              <span className="mr-1 font-mono text-[10px] font-semibold tracking-wider text-ink-muted uppercase">
                Best For:
              </span>
              {AUDIENCE_PILLS.map((item) => (
                <a
                  key={item.label}
                  href="#catalog"
                  onClick={() => setSelectedCategory(item.category)}
                  className="pill-indigo rounded-full px-3 py-1 font-mono text-[10px] font-semibold tracking-wide transition-opacity hover:opacity-85"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Trusted Engineering & Creative Teams Strip */}
      <section className="border-b border-border-hairline bg-subtle py-5">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6 lg:px-8">
          <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-ink-muted">
            Trusted by procurement &amp; product leads at
          </span>
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-2">
            {PARTNER_LOGOS.map((brand) => (
              <span
                key={brand}
                className="font-mono text-xs font-semibold tracking-[0.2em] text-ink/55 transition-colors hover:text-ink"
              >
                {brand}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Editorial Spotlight Stage — Deal of the Week */}
      <section id="spotlight" className="scroll-mt-28 mx-auto max-w-7xl px-4 pt-14 sm:px-6 lg:px-8">
        <Reveal>
          <SpotlightCard
            spotlightColor="rgba(99, 102, 241, 0.1)"
            className="rounded-3xl p-6 sm:p-8 lg:p-10"
          >
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-6">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="pill-indigo inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold">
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
                  <div className="rounded-xl border border-border-hairline bg-subtle p-3">
                    <div className="text-[11px] text-ink-muted">Uptime SLA</div>
                    <div className="mt-0.5 font-mono text-sm font-semibold text-emerald-600 dark:text-emerald-400">
                      {spotlightDeal.audit.uptimeSla}
                    </div>
                  </div>
                  <div className="rounded-xl border border-border-hairline bg-subtle p-3">
                    <div className="text-[11px] text-ink-muted">Verified Runway</div>
                    <div className="mt-0.5 text-xs font-semibold text-ink">34 Months</div>
                  </div>
                  <div className="rounded-xl border border-border-hairline bg-subtle p-3">
                    <div className="text-[11px] text-ink-muted">Compliance</div>
                    <div className="mt-0.5 font-mono text-xs font-semibold text-ink">SOC2 II</div>
                  </div>
                </div>

                <div className="mt-5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-ink-muted">Capped Cohort Allocation</span>
                    <span className="font-mono font-medium text-ink tabular-nums">
                      {spotlightDeal.remainingAllocation} of {spotlightDeal.totalAllocation} seats
                      left
                    </span>
                  </div>
                  <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-subtle">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-indigo-500"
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
                    className="btn-orange-cta inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition-all"
                  >
                    <span>Inspect Dossier &amp; Tiers</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>

                  <button
                    type="button"
                    onClick={() => addToCart(spotlightDeal.slug, spotlightTier2.id, true)}
                    className="inline-flex items-center gap-2 rounded-xl border border-border-hairline bg-surface px-4 py-3 text-sm font-medium text-ink transition-colors hover:border-ink/30"
                  >
                    <span>
                      Quick Add Tier 2 (
                      {formatCurrency(applySelectDiscount(spotlightTier2.price, isSelectMember))})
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
                  coverImage={spotlightDeal.coverImage}
                  heroMetric={spotlightDeal.heroMetric}
                  accentHex={spotlightDeal.accentHex}
                  size="hero"
                />
                <div className="mt-3 flex items-center justify-between rounded-xl border border-border-hairline bg-subtle px-4 py-2.5 text-xs">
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
                  <span className="inline-flex shrink-0 items-center gap-1 font-mono text-[10px] text-emerald-600 dark:text-emerald-400">
                    <CheckCircle2 className="h-3 w-3" />
                    KYC Verified
                  </span>
                </div>
              </div>
            </div>
          </SpotlightCard>
        </Reveal>
      </section>

      {/* 3. Curated Marketplace Gallery */}
      <section id="catalog" className="scroll-mt-28 mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#4338CA] dark:text-indigo-300">
                Audited Cohort Inventory
              </div>
              <h2 className="mt-1.5 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
                Curated Lifetime Software
              </h2>
              <p className="mt-1 text-sm text-ink-muted">
                Twelve flagship products scoring 93+ across engineering resilience, founder KYC, and
                financial runway.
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
                  className="w-full rounded-xl border border-border-hairline bg-surface py-2.5 pr-9 pl-10 text-sm text-ink placeholder:text-ink-muted focus:border-ink focus:outline-none dark:focus:border-white/30"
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
                    ? "pill-indigo font-semibold"
                    : "text-ink-muted hover:bg-subtle hover:text-ink"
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
                        ? "pill-indigo font-semibold"
                        : "text-ink-muted hover:bg-subtle hover:text-ink"
                    )}
                  >
                    {cat} ({count})
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* Deals Grid */}
        {filteredDeals.length === 0 ? (
          <div className="glass-panel mt-10 rounded-2xl p-12 text-center">
            <h3 className="text-base font-semibold text-ink">No matching deals found</h3>
            <p className="mt-1.5 text-xs text-ink-muted">
              Try widening your Trust Score filter or clearing your search query.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="btn-orange-cta mt-4 rounded-xl px-4 py-2 text-xs font-semibold"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <StaggerContainer className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filteredDeals.map((deal) => (
              <StaggerItem key={deal.slug} className="flex">
                <DealCard deal={deal} />
              </StaggerItem>
            ))}
          </StaggerContainer>
        )}
      </section>

      {/* 4. Dealstra vs AppSumo & Dealify Comparison Matrix */}
      <section id="compare-platforms" className="scroll-mt-28 border-y border-border-hairline bg-subtle py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl">
              <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#4338CA] dark:text-indigo-300">
                Institutional Standard vs Legacy Coupon Sites
              </div>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight text-ink">
                Why senior buyers and SaaS founders switch to Dealstra
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                Legacy deal marketplaces optimize for high-volume discounts and urgency banners.
                Dealstra optimizes for software longevity, buyer capital protection, and founder
                brand equity.
              </p>
            </div>

            <div className="glass-panel mt-8 overflow-x-auto rounded-2xl">
              <table className="w-full min-w-[680px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-border-hairline">
                    <th className="w-56 px-5 py-4 font-mono text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
                      Standard
                    </th>
                    <th className="bg-emerald-500/10 px-5 py-4">
                      <div className="flex items-center gap-2 text-sm font-semibold text-ink">
                        <ShieldCheck className="h-4 w-4 text-emerald-500" />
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
                      dealstra: "Bespoke editorial & studio showcase · zero cheap hype",
                      appsumo: "Aggressive yellow promo banners & countdowns",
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
                      <td className="bg-emerald-500/5 px-5 py-4 font-medium text-ink">
                        <span className="inline-flex items-start gap-2">
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-500" />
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
          </Reveal>
        </div>
      </section>

      {/* 5. 5-Step Vetting Protocol Bento */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                How Every Tool Earns a Dossier
              </div>
              <h2 className="mt-1.5 text-3xl font-semibold tracking-tight text-ink">
                The 5-Step Vetting Protocol
              </h2>
            </div>
            <Link
              href="/trust"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#4338CA] hover:underline dark:text-indigo-300"
            >
              <span>Explore full audit rubric &amp; Escrow mechanics</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </Reveal>

        <StaggerContainer className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-5">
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
            <StaggerItem key={item.step} className="flex">
              <SpotlightCard
                spotlightColor="rgba(99, 102, 241, 0.08)"
                className="flex w-full flex-col justify-between p-5"
              >
                <div>
                  <span className="font-mono text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                    STEP {item.step}
                  </span>
                  <h3 className="mt-2.5 text-sm font-semibold text-ink">{item.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-ink-muted">{item.desc}</p>
                </div>
                <div className="mt-5 h-px w-10 bg-emerald-500/40" />
              </SpotlightCard>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </section>

      {/* 6. Dual Institutional Social Proof */}
      <section className="border-t border-border-hairline bg-subtle py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <SpotlightCard spotlightColor="rgba(16, 185, 129, 0.1)" className="p-6 sm:p-8">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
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
                <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 font-mono text-[10px] text-emerald-700 dark:text-emerald-300">
                  Verified Tier 2 Owner
                </span>
              </div>
            </SpotlightCard>

            <SpotlightCard spotlightColor="rgba(99, 102, 241, 0.1)" className="p-6 sm:p-8">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#4338CA] dark:text-indigo-300">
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
                  className="inline-flex items-center gap-1 font-medium text-[#4338CA] hover:underline dark:text-indigo-300"
                >
                  <span>Apply as Partner</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </SpotlightCard>
          </Reveal>
        </div>
      </section>

      {/* 7. Dealstra Select — Black Card Concierge Section */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-emerald-500/30 bg-[#061813] p-8 text-[#F5F7FA] shadow-[0_30px_80px_-24px_rgba(6,35,27,0.45)] sm:p-11">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/60 to-transparent"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-28 -right-24 h-80 w-80 rounded-full bg-emerald-500/20 blur-3xl"
            />

            <div className="relative flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/15 px-3 py-1 font-mono text-[11px] font-semibold text-emerald-300">
                  <Crown className="h-3.5 w-3.5" />
                  DEALSTRA SELECT · $129 / YEAR
                </div>
                <h2 className="mt-4 font-serif text-3xl tracking-tight sm:text-4xl">
                  Private allocation access &amp;{" "}
                  <span className="italic text-amber-300">10% off every cohort forever.</span>
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                  Instant 10% savings across all lifetime tiers, extended 90-day Escrow refund
                  window, 48-hour early cohort access before capped seats close, and priority
                  concierge sourcing.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => void toggleSelectMember()}
                  className="btn-orange-cta inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition-all"
                >
                  <Sparkles className="h-4 w-4" />
                  <span>
                    {isSelectMember
                      ? "Select Pass Active (-10% Live)"
                      : "Preview Select (-10% Live)"}
                  </span>
                </button>
                <Link
                  href="/membership"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/10 px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-white/15"
                >
                  <span>Calculate ROI</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
