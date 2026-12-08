"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Calculator,
  Check,
  CheckCircle2,
  ChevronRight,
  Copy,
  ExternalLink,
  Heart,
  Lock,
  MessageSquare,
  Scale,
  ShieldCheck,
  Sparkles,
  Star,
  X,
} from "lucide-react";
import { DealMockup } from "@/components/DealMockup";
import { Reveal, SpotlightCard } from "@/components/MotionPrimitives";
import { TrustScoreBadge } from "@/components/TrustScoreBadge";
import { useStore } from "@/context/StoreContext";
import { applySelectDiscount, cn, formatCurrency, formatDisplayDate } from "@/lib/utils";
import { Deal } from "@/types/deal";

type ShowcaseView = "overview" | "analytics" | "security";
type DetailTab = "specs" | "reviews" | "qa" | "changelog";

export function DealDetailClient({ deal }: { deal: Deal }) {
  const {
    isSelectMember,
    addToCart,
    compareSlugs,
    toggleCompare,
    savedSlugs,
    toggleSaved,
    customQuestions,
    addDealQuestion,
    pushToast,
  } = useStore();

  const defaultTier = deal.tiers.find((t) => t.recommended) ?? deal.tiers[0];
  const [selectedTierId, setSelectedTierId] = useState<string>(defaultTier.id);
  const [showcaseView, setShowcaseView] = useState<ShowcaseView>("overview");
  const [activeTab, setActiveTab] = useState<DetailTab>("specs");
  const [partnerModalOpen, setPartnerModalOpen] = useState(false);
  const [copiedPromo, setCopiedPromo] = useState(false);

  const [teamSeats, setTeamSeats] = useState<number>(8);
  const [horizonYears, setHorizonYears] = useState<number>(3);

  const [qaAuthor, setQaAuthor] = useState("");
  const [qaRole, setQaRole] = useState("");
  const [qaText, setQaText] = useState("");

  const selectedTier = deal.tiers.find((t) => t.id === selectedTierId) ?? deal.tiers[0];
  const effectivePrice = applySelectDiscount(selectedTier.price, isSelectMember);
  const isComparing = compareSlugs.includes(deal.slug);
  const isSaved = savedSlugs.includes(deal.slug);

  const mergedQA = useMemo(() => {
    const userAdded = customQuestions[deal.slug] ?? [];
    return [...userAdded, ...deal.qa];
  }, [customQuestions, deal.slug, deal.qa]);

  const recurringCost = teamSeats * deal.monthlyPerSeatPrice * 12 * horizonYears;
  const netSavings = Math.max(0, recurringCost - effectivePrice);
  const monthlyRecurring = Math.max(1, teamSeats * deal.monthlyPerSeatPrice);
  const breakEvenMonths = Math.max(1, Math.ceil(effectivePrice / monthlyRecurring));
  const roiPercent = Math.round((netSavings / Math.max(1, effectivePrice)) * 100);

  const handleQuestionSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!qaText.trim()) return;
    addDealQuestion(deal.slug, qaAuthor, qaRole, qaText);
    setQaText("");
    setActiveTab("qa");
  };

  const limitKeys = Array.from(
    new Set(deal.tiers.flatMap((t) => Object.keys(t.limits)))
  );

  return (
    <div className="bg-cinema-glow">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
        {/* Breadcrumb & Header Controls */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <nav className="flex items-center gap-1.5 text-xs text-ink-muted" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-ink">
              Marketplace
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span>{deal.category}</span>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="font-medium text-ink">{deal.name}</span>
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => toggleSaved(deal.slug)}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-medium transition-colors",
                isSaved
                  ? "border-rose-500/30 bg-rose-500/10 text-rose-500 dark:text-rose-300"
                  : "border-border-hairline bg-surface text-ink-muted hover:text-ink"
              )}
            >
              <Heart className={cn("h-3.5 w-3.5", isSaved && "fill-current")} />
              <span>{isSaved ? "Saved" : "Save"}</span>
            </button>

            <button
              type="button"
              onClick={() => toggleCompare(deal.slug)}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-medium transition-colors",
                isComparing
                  ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                  : "border-border-hairline bg-surface text-ink-muted hover:text-ink"
              )}
            >
              <Scale className="h-3.5 w-3.5" />
              <span>{isComparing ? "In Compare" : "Compare"}</span>
            </button>
          </div>
        </div>

        {/* Main Split Showcase + Sticky Tier Stacker */}
        <div className="mt-7 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left Column */}
          <div className="space-y-6 lg:col-span-7">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <TrustScoreBadge score={deal.audit.overallScore} size="md" />
                <span className="rounded-full border border-border-hairline bg-surface px-2.5 py-1 font-mono text-[11px] text-ink-muted">
                  {deal.audit.auditId}
                </span>
                {deal.editorsChoice && (
                  <span className="inline-flex items-center gap-1 rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-1 text-[11px] font-semibold text-amber-700 dark:text-amber-300">
                    <Sparkles className="h-3 w-3" />
                    Editor&apos;s Pick
                  </span>
                )}
              </div>

              <h1 className="mt-4 font-serif text-4xl tracking-tight text-ink sm:text-5xl">
                {deal.name}
              </h1>
              <p className="mt-2.5 text-base leading-relaxed text-ink-muted">{deal.tagline}</p>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted">{deal.description}</p>
            </div>

            {/* Interactive Multi-View Visual Showcase */}
            <div className="glass-panel rounded-2xl p-4 sm:p-5">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <div className="inline-flex rounded-xl border border-border-hairline bg-canvas p-1">
                  {(
                    [
                      { id: "overview", label: "Studio Showcase" },
                      { id: "analytics", label: "Telemetry & SLA" },
                      { id: "security", label: "Security Posture" },
                    ] as { id: ShowcaseView; label: string }[]
                  ).map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setShowcaseView(tab.id)}
                      className={cn(
                        "rounded-lg px-3 py-1.5 text-xs font-medium transition-colors",
                        showcaseView === tab.id
                          ? "bg-surface text-ink shadow-xs"
                          : "text-ink-muted hover:text-ink"
                      )}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
                <span className="font-mono text-[11px] text-ink-muted">
                  {deal.buyersCount} verified lifetime teams
                </span>
              </div>

              <DealMockup
                type={deal.mockupType}
                name={deal.name}
                coverImage={deal.coverImage}
                heroMetric={deal.heroMetric}
                accentHex={deal.accentHex}
                size="detail"
                view={showcaseView}
                priority
              />

              {deal.galleryImages && deal.galleryImages.length > 0 && (
                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {deal.galleryImages.map((src, idx) => (
                    <div
                      key={src}
                      className="relative aspect-[16/10] overflow-hidden rounded-xl border border-border-hairline bg-[#05060A]"
                    >
                      <Image
                        src={src}
                        alt={`${deal.name} studio showcase ${idx + 1}`}
                        fill
                        sizes="(max-width: 640px) 100vw, 33vw"
                        className="object-cover transition-transform duration-300 hover:scale-105"
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Verified Founder & Compliance Card */}
            <SpotlightCard className="p-5">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div className="flex items-center gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-ink font-mono text-sm font-semibold text-canvas">
                    {deal.audit.founder.initials}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-ink">
                        {deal.audit.founder.name}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2 py-0.5 font-mono text-[10px] font-medium text-emerald-700 dark:text-emerald-300">
                        <CheckCircle2 className="h-3 w-3" />
                        KYC Verified
                      </span>
                    </div>
                    <div className="mt-0.5 text-xs text-ink-muted">
                      {deal.audit.founder.role} · {deal.audit.founder.location}
                    </div>
                    <div className="mt-0.5 text-[11px] text-ink-muted">
                      {deal.audit.founder.previousExits} ({deal.audit.founder.verifiedHandle})
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {deal.audit.complianceBadges.map((badge) => (
                    <span
                      key={badge}
                      className="rounded-lg border border-border-hairline bg-canvas/80 px-2.5 py-1 font-mono text-[11px] font-medium text-ink"
                    >
                      {badge}
                    </span>
                  ))}
                </div>
              </div>
            </SpotlightCard>
          </div>

          {/* Right Column: Sticky License Tier Stacker */}
          <aside className="lg:sticky lg:top-22 lg:col-span-5">
            <div className="glass-panel rounded-2xl p-5 sm:p-6">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
                  Select Lifetime Tier
                </span>
                <span className="font-mono text-[11px] text-emerald-600 tabular-nums dark:text-emerald-400">
                  {deal.remainingAllocation} / {deal.totalAllocation} left
                </span>
              </div>

              <div className="mt-3.5 space-y-2.5">
                {deal.tiers.map((tier) => {
                  const selected = tier.id === selectedTier.id;
                  const price = applySelectDiscount(tier.price, isSelectMember);
                  return (
                    <button
                      key={tier.id}
                      type="button"
                      onClick={() => setSelectedTierId(tier.id)}
                      className={cn(
                        "w-full rounded-xl border p-3.5 text-left transition-all",
                        selected
                          ? "border-ink bg-canvas ring-1 ring-ink dark:border-white/50 dark:ring-white/30"
                          : "border-border-hairline bg-canvas/50 hover:border-ink/30 dark:hover:border-white/20"
                      )}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-semibold text-ink">{tier.name}</span>
                            {tier.recommended && (
                              <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 font-mono text-[10px] font-semibold text-emerald-700 dark:text-emerald-300">
                                Most Chosen
                              </span>
                            )}
                          </div>
                          <div className="mt-0.5 text-xs text-ink-muted">
                            {tier.seats} · {tier.tagline}
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="font-mono text-base font-semibold text-ink tabular-nums">
                            {formatCurrency(price)}
                          </div>
                          {isSelectMember && (
                            <div className="font-mono text-[10px] text-ink-muted line-through tabular-nums">
                              {formatCurrency(tier.price)}
                            </div>
                          )}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 rounded-xl border border-border-hairline bg-canvas/75 p-4">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-ink">Included in {selectedTier.name}</span>
                  <span className="font-mono text-[11px] text-ink-muted tabular-nums">
                    Retail {formatCurrency(selectedTier.retailAnnualValue)}/yr
                  </span>
                </div>
                <ul className="mt-3 space-y-2">
                  {selectedTier.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-xs text-ink-muted">
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-500" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 space-y-2.5">
                {(() => {
                  const partnerUrl = selectedTier.partnerCheckoutUrl ?? deal.partnerCheckoutUrl;
                  if (partnerUrl) {
                    return (
                      <button
                        type="button"
                        onClick={() => {
                          setCopiedPromo(false);
                          setPartnerModalOpen(true);
                        }}
                        className="btn-orange-cta flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-semibold transition-all"
                      >
                        <ExternalLink className="h-4 w-4" />
                        <span>
                          Claim {selectedTier.name} — {formatCurrency(effectivePrice)}
                        </span>
                      </button>
                    );
                  }
                  if (deal.isSample) {
                    return (
                      <button
                        type="button"
                        onClick={() =>
                          pushToast(
                            "Added to Cohort Waitlist",
                            `We will notify you as soon as ${deal.name} opens for live checkout.`,
                            "emerald"
                          )
                        }
                        className="flex w-full items-center justify-center gap-2 rounded-xl border border-border-hairline bg-subtle px-5 py-3.5 text-sm font-semibold text-ink transition-colors hover:border-ink/30"
                      >
                        <Lock className="h-4 w-4 text-emerald-500" />
                        <span>Cohort Opening Soon — Notify Me</span>
                      </button>
                    );
                  }
                  return (
                    <button
                      type="button"
                      onClick={() => addToCart(deal.slug, selectedTier.id, true)}
                      className="btn-orange-cta flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-semibold transition-all"
                    >
                      <Lock className="h-4 w-4" />
                      <span>
                        Add {selectedTier.name} — {formatCurrency(effectivePrice)}
                      </span>
                    </button>
                  );
                })()}

                {!isSelectMember && (
                  <Link
                    href="/membership"
                    className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-2.5 text-xs font-medium text-amber-800 transition-colors hover:bg-amber-500/20 dark:text-amber-200"
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>
                      Pay {formatCurrency(applySelectDiscount(selectedTier.price, true))} with
                      Dealstra Select (-10%)
                    </span>
                  </Link>
                )}
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-border-hairline pt-3.5 text-[11px] text-ink-muted">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" />
                  {isSelectMember ? "90-Day" : "60-Day"} Escrow Refund
                </span>
                <span>One-time payment · No renewal</span>
              </div>
            </div>
          </aside>
        </div>

        {/* Dealstra Vetting Dossier */}
        <Reveal className="mt-12">
          <SpotlightCard spotlightColor="rgba(16, 185, 129, 0.12)" className="p-6 sm:p-8">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <div className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Official Dealstra Vetting Dossier
                </div>
                <div className="mt-4 flex items-baseline gap-3">
                  <span className="font-mono text-4xl font-semibold tracking-tight text-ink tabular-nums">
                    {deal.audit.overallScore}
                  </span>
                  <span className="font-mono text-sm text-ink-muted">/ 100 Verified Trust Score</span>
                </div>
                <div className="mt-2 font-mono text-xs text-ink-muted">
                  Audit ID: {deal.audit.auditId} · Audited {formatDisplayDate(deal.audit.auditedAt)}
                </div>

                <div className="mt-5 rounded-xl border border-border-hairline bg-canvas/75 p-4">
                  <div className="text-xs font-semibold text-ink">Lead Technical Auditor Note</div>
                  <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
                    {deal.audit.auditorNote}
                  </p>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-3 text-xs">
                  <div className="rounded-xl border border-border-hairline bg-canvas/75 p-3">
                    <div className="text-ink-muted">Verified Runway</div>
                    <div className="mt-0.5 font-semibold text-ink">{deal.audit.runwayStatus}</div>
                  </div>
                  <div className="rounded-xl border border-border-hairline bg-canvas/75 p-3">
                    <div className="text-ink-muted">Observed Uptime</div>
                    <div className="mt-0.5 font-mono font-semibold text-emerald-600 dark:text-emerald-400">
                      {deal.audit.uptimeSla}
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-col justify-center space-y-4 lg:col-span-7">
                {[
                  {
                    label: "Code Architecture & Uptime Resilience",
                    score: deal.audit.pillars.codeAndUptime,
                  },
                  { label: "Founder Identity KYC & Track Record", score: deal.audit.pillars.founderKyc },
                  {
                    label: "Balance Sheet & Financial Runway",
                    score: deal.audit.pillars.financialRunway,
                  },
                  {
                    label: "Security, Encryption & GDPR Posture",
                    score: deal.audit.pillars.securityPrivacy,
                  },
                  {
                    label: "Shipping Velocity & Changelog Cadence",
                    score: deal.audit.pillars.productVelocity,
                  },
                ].map((pillar) => (
                  <div key={pillar.label}>
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium text-ink">{pillar.label}</span>
                      <span className="font-mono font-semibold text-emerald-600 tabular-nums dark:text-emerald-400">
                        {pillar.score}/100
                      </span>
                    </div>
                    <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-subtle">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-emerald-600 to-emerald-400"
                        style={{ width: `${pillar.score}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </SpotlightCard>
        </Reveal>

        {/* Interactive SaaS ROI Calculator */}
        <Reveal className="mt-8">
          <div className="glass-panel rounded-2xl p-6 sm:p-8">
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
              <div>
                <div className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
                  <Calculator className="h-3.5 w-3.5" />
                  Interactive Ownership ROI Calculator
                </div>
                <h2 className="mt-1 text-xl font-semibold text-ink">
                  Compare {deal.name} Lifetime vs Standard SaaS Subscriptions
                </h2>
              </div>
              <span className="font-mono text-xs text-ink-muted">
                Based on {formatCurrency(deal.monthlyPerSeatPrice)}/seat/mo standard pricing
              </span>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="space-y-5 lg:col-span-5">
                <div>
                  <div className="flex items-center justify-between text-xs">
                    <label htmlFor="roi-seats" className="font-medium text-ink">
                      Team Seats Required
                    </label>
                    <span className="font-mono font-semibold text-ink tabular-nums">
                      {teamSeats} {teamSeats === 1 ? "seat" : "seats"}
                    </span>
                  </div>
                  <input
                    id="roi-seats"
                    type="range"
                    min={1}
                    max={35}
                    value={teamSeats}
                    onChange={(e) => setTeamSeats(Number(e.target.value))}
                    className="mt-2 w-full accent-emerald-500"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between text-xs">
                    <label htmlFor="roi-years" className="font-medium text-ink">
                      Ownership Horizon
                    </label>
                    <span className="font-mono font-semibold text-ink tabular-nums">
                      {horizonYears} {horizonYears === 1 ? "year" : "years"}
                    </span>
                  </div>
                  <input
                    id="roi-years"
                    type="range"
                    min={1}
                    max={5}
                    value={horizonYears}
                    onChange={(e) => setHorizonYears(Number(e.target.value))}
                    className="mt-2 w-full accent-emerald-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:col-span-7">
                <div className="rounded-xl border border-border-hairline bg-canvas/75 p-4">
                  <div className="text-xs text-ink-muted">Recurring SaaS Cost</div>
                  <div className="mt-1.5 font-mono text-2xl font-semibold text-ink-muted line-through tabular-nums">
                    {formatCurrency(recurringCost)}
                  </div>
                  <div className="mt-1 text-[11px] text-ink-muted">Over {horizonYears} years</div>
                </div>

                <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4">
                  <div className="text-xs font-medium text-emerald-700 dark:text-emerald-300">
                    Net Cash Retained
                  </div>
                  <div className="mt-1.5 font-mono text-2xl font-semibold text-emerald-600 tabular-nums dark:text-emerald-300">
                    {formatCurrency(netSavings)}
                  </div>
                  <div className="mt-1 font-mono text-[11px] text-emerald-700/80 dark:text-emerald-300/80">
                    +{roiPercent.toLocaleString()}% ROI vs subscription
                  </div>
                </div>

                <div className="rounded-xl border border-border-hairline bg-canvas/75 p-4">
                  <div className="text-xs text-ink-muted">Break-Even Point</div>
                  <div className="mt-1.5 font-mono text-2xl font-semibold text-ink tabular-nums">
                    {breakEvenMonths} {breakEvenMonths === 1 ? "month" : "months"}
                  </div>
                  <div className="mt-1 text-[11px] text-ink-muted">
                    Using {selectedTier.name} ({formatCurrency(effectivePrice)})
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Tabbed Deep Dive */}
        <section className="mt-10">
          <div className="flex flex-wrap gap-2 border-b border-border-hairline pb-3">
            {(
              [
                { id: "specs", label: "Tier Matrix & Limits" },
                { id: "reviews", label: `Verified Reviews (${deal.reviews.length})` },
                { id: "qa", label: `Founder Q&A (${mergedQA.length})` },
                { id: "changelog", label: `Live Changelog (${deal.changelog.length})` },
              ] as { id: DetailTab; label: string }[]
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "rounded-xl px-4 py-2 text-xs font-semibold transition-colors",
                  activeTab === tab.id
                    ? "bg-ink text-canvas"
                    : "border border-border-hairline bg-surface text-ink-muted hover:text-ink"
                )}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {activeTab === "specs" && (
            <div className="glass-panel mt-6 overflow-x-auto rounded-2xl">
              <table className="w-full min-w-[640px] border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-border-hairline">
                    <th className="px-5 py-4 font-mono text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
                      Entitlement
                    </th>
                    {deal.tiers.map((tier) => (
                      <th key={tier.id} className="px-5 py-4">
                        <div className="text-sm font-semibold text-ink">{tier.name}</div>
                        <div className="font-mono text-xs text-emerald-600 dark:text-emerald-400">
                          {formatCurrency(applySelectDiscount(tier.price, isSelectMember))} one-time
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-hairline">
                  {limitKeys.map((key) => (
                    <tr key={key}>
                      <td className="px-5 py-3.5 font-medium text-ink-muted">{key}</td>
                      {deal.tiers.map((tier) => (
                        <td key={tier.id} className="px-5 py-3.5 font-mono text-ink">
                          {tier.limits[key] ?? "Included"}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {activeTab === "reviews" && (
            <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
              {deal.reviews.map((rev) => (
                <SpotlightCard key={rev.id} className="p-5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1 text-amber-400">
                      {Array.from({ length: rev.rating }).map((_, idx) => (
                        <Star key={idx} className="h-3.5 w-3.5 fill-current" />
                      ))}
                    </div>
                    <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] text-emerald-700 dark:text-emerald-300">
                      Verified · {rev.tierPurchased} · {rev.monthsUsed}m active
                    </span>
                  </div>
                  <h3 className="mt-3 text-sm font-semibold text-ink">{rev.headline}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-ink-muted">{rev.body}</p>
                  <div className="mt-4 border-t border-border-hairline pt-3 text-xs">
                    <span className="font-semibold text-ink">{rev.author}</span>
                    <span className="text-ink-muted">
                      {" "}
                      · {rev.role}, {rev.company}
                    </span>
                  </div>
                </SpotlightCard>
              ))}
            </div>
          )}

          {activeTab === "qa" && (
            <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
              <div className="space-y-4 lg:col-span-7">
                {mergedQA.map((item) => (
                  <div key={item.id} className="glass-panel rounded-2xl p-5">
                    <div className="flex items-center justify-between text-xs text-ink-muted">
                      <span>
                        <strong className="text-ink">{item.questionAuthor}</strong> ·{" "}
                        {item.questionRole}
                      </span>
                      <span className="font-mono text-[11px]">{item.askedAt}</span>
                    </div>
                    <p className="mt-2 text-sm font-medium text-ink">{item.question}</p>

                    {item.answer ? (
                      <div className="mt-3.5 rounded-xl border border-emerald-500/25 bg-emerald-500/10 p-3.5">
                        <div className="flex items-center gap-1.5 text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          <span>
                            {deal.audit.founder.name} ({deal.audit.founder.role})
                          </span>
                        </div>
                        <p className="mt-1.5 text-xs leading-relaxed text-ink">{item.answer}</p>
                      </div>
                    ) : (
                      <div className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-subtle px-2.5 py-1 font-mono text-[11px] text-ink-muted">
                        <MessageSquare className="h-3 w-3" />
                        Awaiting Founder Reply (Avg SLA: 4h)
                      </div>
                    )}
                  </div>
                ))}
              </div>

              <form
                onSubmit={handleQuestionSubmit}
                className="glass-panel h-fit rounded-2xl p-5 lg:col-span-5"
              >
                <h3 className="text-sm font-semibold text-ink">Ask {deal.audit.founder.name}</h3>
                <p className="mt-1 text-xs text-ink-muted">
                  Questions go directly to the verified founder and appear publicly on this dossier.
                </p>

                <div className="mt-4 space-y-3">
                  <input
                    id="qa-author"
                    name="qaAuthor"
                    type="text"
                    value={qaAuthor}
                    onChange={(e) => setQaAuthor(e.target.value)}
                    placeholder="Your name (e.g. Jordan Lee)"
                    className="w-full rounded-xl border border-border-hairline bg-canvas px-3 py-2 text-xs text-ink placeholder:text-ink-muted focus:border-ink focus:outline-none"
                  />
                  <input
                    id="qa-role"
                    name="qaRole"
                    type="text"
                    value={qaRole}
                    onChange={(e) => setQaRole(e.target.value)}
                    placeholder="Role or company (e.g. Head of Ops)"
                    className="w-full rounded-xl border border-border-hairline bg-canvas px-3 py-2 text-xs text-ink placeholder:text-ink-muted focus:border-ink focus:outline-none"
                  />
                  <textarea
                    id="qa-question"
                    name="qaQuestion"
                    rows={3}
                    required
                    value={qaText}
                    onChange={(e) => setQaText(e.target.value)}
                    placeholder="Ask about SAML SSO, API rate limits, roadmap, or data residency..."
                    className="w-full rounded-xl border border-border-hairline bg-canvas px-3 py-2 text-xs text-ink placeholder:text-ink-muted focus:border-ink focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-ink px-4 py-2.5 text-xs font-semibold text-canvas transition-opacity hover:opacity-90"
                  >
                    <span>Post Question to Dossier</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </form>
            </div>
          )}

          {activeTab === "changelog" && (
            <div className="mt-6 space-y-3">
              {deal.changelog.map((entry) => (
                <div
                  key={entry.version}
                  className="glass-panel flex flex-col justify-between gap-2 rounded-2xl p-5 sm:flex-row sm:items-center"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="rounded-md border border-border-hairline bg-canvas px-2 py-0.5 font-mono text-[11px] font-semibold text-ink">
                        {entry.version}
                      </span>
                      <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 font-mono text-[10px] font-medium text-emerald-700 dark:text-emerald-300">
                        {entry.tag}
                      </span>
                      <span className="text-sm font-semibold text-ink">{entry.title}</span>
                    </div>
                    <p className="mt-1.5 text-xs text-ink-muted">{entry.summary}</p>
                  </div>
                  <span className="shrink-0 font-mono text-xs text-ink-muted">{entry.date}</span>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>

      {/* Tracked Partner Checkout Modal */}
      {partnerModalOpen && (selectedTier.partnerCheckoutUrl ?? deal.partnerCheckoutUrl) && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="partner-checkout-title"
        >
          <div className="glass-panel w-full max-w-md overflow-hidden rounded-3xl">
            <div className="flex items-center justify-between border-b border-white/10 bg-[#0B0F17] px-6 py-4 text-white">
              <div>
                <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-emerald-400">
                  Verified Partner Checkout
                </div>
                <h3 id="partner-checkout-title" className="mt-0.5 text-base font-semibold">
                  {deal.name} · {selectedTier.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setPartnerModalOpen(false)}
                aria-label="Close partner checkout modal"
                className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-4 p-6">
              <p className="text-xs leading-relaxed text-ink-muted">
                You will complete checkout directly on {deal.name}&apos;s official payment page
                under Dealstra&apos;s verified partner agreement and 60-day refund guarantee.
              </p>

              {deal.partnerPromoCode && (
                <div className="rounded-xl border border-border-hairline bg-subtle p-3.5">
                  <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-ink-muted">
                    Exclusive Dealstra Promo Code
                  </div>
                  <div className="mt-1.5 flex items-center justify-between gap-2">
                    <code className="font-mono text-sm font-bold tracking-wider text-ink">
                      {deal.partnerPromoCode}
                    </code>
                    <button
                      type="button"
                      onClick={() => {
                        void navigator.clipboard.writeText(deal.partnerPromoCode ?? "");
                        setCopiedPromo(true);
                      }}
                      className="pill-indigo inline-flex items-center gap-1 rounded-lg px-2.5 py-1 font-mono text-[11px] font-semibold"
                    >
                      {copiedPromo ? (
                        <>
                          <Check className="h-3 w-3" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" />
                          <span>Copy Code</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}

              <div className="flex flex-col gap-2 pt-1">
                <a
                  href={selectedTier.partnerCheckoutUrl ?? deal.partnerCheckoutUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setPartnerModalOpen(false)}
                  className="btn-orange-cta flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold"
                >
                  <span>Continue to Partner Checkout</span>
                  <ExternalLink className="h-4 w-4" />
                </a>
                <button
                  type="button"
                  onClick={() => setPartnerModalOpen(false)}
                  className="rounded-xl border border-border-hairline px-4 py-2.5 text-xs font-medium text-ink-muted transition-colors hover:text-ink"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
