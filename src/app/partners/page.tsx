"use client";

import React, { useState } from "react";
import {
  ArrowRight,
  Award,
  Building2,
  Check,
  CheckCircle2,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";
import { DEAL_CATEGORIES } from "@/data/deals";
import { useStore } from "@/context/StoreContext";
import { cn, formatCurrency } from "@/lib/utils";
import { DealCategory, PartnerApplication } from "@/types/deal";

export default function PartnersPage() {
  const { submitPartnerApplication, partnerApplications } = useStore();

  // Interactive Payout Estimator
  const [tierPrice, setTierPrice] = useState(119);
  const [seatsCap, setSeatsCap] = useState(800);
  const [upgradeRate, setUpgradeRate] = useState(16);

  const grossSales = tierPrice * seatsCap;
  const dealstraPayout = Math.round(grossSales * 0.75);
  const legacyPayout = Math.round(grossSales * 0.35);
  const founderAdvantage = dealstraPayout - legacyPayout;
  const upgradedAccounts = Math.round((seatsCap * upgradeRate) / 100);
  const projectedYear2Arr = upgradedAccounts * 1200;

  // 3-Step Partner Application Form
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [submittedApp, setSubmittedApp] = useState<PartnerApplication | null>(null);

  const [productName, setProductName] = useState("");
  const [websiteUrl, setWebsiteUrl] = useState("");
  const [category, setCategory] = useState<DealCategory>("AI & Automation");
  const [currentMrr, setCurrentMrr] = useState("$25k–$100k MRR");

  const [proposedTierPrice, setProposedTierPrice] = useState(79);
  const [allocationCap, setAllocationCap] = useState(600);
  const [supportSla, setSupportSla] = useState("< 4 business hours");

  const [compliance, setCompliance] = useState<string[]>(["GDPR Compliant", "Zero AI Training"]);
  const [founderName, setFounderName] = useState("");
  const [founderEmail, setFounderEmail] = useState("");

  const toggleCompliance = (badge: string) => {
    setCompliance((prev) =>
      prev.includes(badge) ? prev.filter((b) => b !== badge) : [...prev, badge]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const record = submitPartnerApplication({
      productName: productName.trim() || "Untitled SaaS",
      websiteUrl: websiteUrl.trim() || "https://example.com",
      category,
      currentMrr,
      proposedTierPrice,
      allocationCap,
      supportSla,
      compliance,
      founderName: founderName.trim() || "Founder",
      founderEmail: founderEmail.trim() || "founder@company.com",
    });
    setSubmittedApp(record);
  };

  const resetForm = () => {
    setSubmittedApp(null);
    setStep(1);
    setProductName("");
    setWebsiteUrl("");
    setFounderName("");
    setFounderEmail("");
  };

  return (
    <div>
      {/* Editorial Hero */}
      <section className="border-b border-border-hairline bg-editorial-grid py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-600/20 bg-surface px-3 py-1 font-mono text-[11px] font-semibold text-emerald-700 dark:border-emerald-500/30 dark:text-emerald-300">
              <Building2 className="h-3.5 w-3.5" />
              DEALSTRA PARTNER PORTAL · 75/25 CREATOR SPLIT
            </div>

            <h1 className="mt-5 font-serif text-4xl leading-tight tracking-tight text-ink sm:text-5xl lg:text-6xl">
              Acquire 1,000 high-LTV enterprise teams{" "}
              <span className="italic text-ink-muted">without cheapening your brand.</span>
            </h1>

            <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-muted">
              Legacy coupon sites take 60–70% of your revenue and plaster bright yellow flash
              discounts across your product. Dealstra gives verified SaaS founders magazine-grade
              editorial storytelling, capped cohorts, and industry-leading 75% revenue share.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#apply"
                className="inline-flex items-center gap-2 rounded-xl bg-ink px-5 py-3 text-sm font-medium text-canvas transition-opacity hover:opacity-90"
              >
                <span>Submit SaaS for Audit</span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#estimator"
                className="inline-flex items-center gap-2 rounded-xl border border-border-hairline bg-surface px-5 py-3 text-sm font-medium text-ink transition-colors hover:border-ink/25"
              >
                <span>Estimate 75% Payout</span>
              </a>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: "75% Founder Revenue",
                desc: "Keep three-quarters of every dollar. Zero listing fees or forced ad spend.",
              },
              {
                title: "84% B2B Decision Makers",
                desc: "Sell directly to CTOs, VP Ops, and agency owners — not serial coupon hunters.",
              },
              {
                title: "Hard Seat Caps",
                desc: "Lock exact cohort limits (e.g., 500 teams) so support load remains predictable.",
              },
              {
                title: "Built-In Expansion Path",
                desc: "Seat-capped tiers naturally convert growing teams onto recurring enterprise plans.",
              },
            ].map((card) => (
              <div
                key={card.title}
                className="rounded-2xl border border-border-hairline bg-surface p-5"
              >
                <div className="text-sm font-semibold text-ink">{card.title}</div>
                <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Founder Payout Estimator */}
      <section id="estimator" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-border-hairline bg-surface p-6 sm:p-8 lg:p-10">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <div className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                <TrendingUp className="h-3.5 w-3.5" />
                Creator Economics Simulator
              </div>
              <h2 className="mt-1.5 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
                Interactive Founder Payout &amp; Year-2 ARR Estimator
              </h2>
            </div>
            <span className="font-mono text-xs text-ink-muted">
              Dealstra 75% vs Legacy ~35% net split
            </span>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-5">
              <div>
                <div className="flex justify-between text-xs">
                  <label htmlFor="est-price" className="font-medium text-ink">
                    Blended Lifetime Tier Price
                  </label>
                  <span className="font-mono font-semibold text-ink tabular-nums">
                    {formatCurrency(tierPrice)}
                  </span>
                </div>
                <input
                  id="est-price"
                  type="range"
                  min={49}
                  max={299}
                  step={5}
                  value={tierPrice}
                  onChange={(e) => setTierPrice(Number(e.target.value))}
                  className="mt-2 w-full accent-emerald-600"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs">
                  <label htmlFor="est-seats" className="font-medium text-ink">
                    Capped Cohort Licenses Sold
                  </label>
                  <span className="font-mono font-semibold text-ink tabular-nums">
                    {seatsCap.toLocaleString()} licenses
                  </span>
                </div>
                <input
                  id="est-seats"
                  type="range"
                  min={250}
                  max={3000}
                  step={50}
                  value={seatsCap}
                  onChange={(e) => setSeatsCap(Number(e.target.value))}
                  className="mt-2 w-full accent-emerald-600"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs">
                  <label htmlFor="est-upgrade" className="font-medium text-ink">
                    12-Month Team Expansion Upgrade Rate
                  </label>
                  <span className="font-mono font-semibold text-ink tabular-nums">
                    {upgradeRate}% ({upgradedAccounts} accounts)
                  </span>
                </div>
                <input
                  id="est-upgrade"
                  type="range"
                  min={5}
                  max={30}
                  value={upgradeRate}
                  onChange={(e) => setUpgradeRate(Number(e.target.value))}
                  className="mt-2 w-full accent-emerald-600"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
              <div className="rounded-2xl border border-emerald-600/25 bg-emerald-50/70 p-5 dark:border-emerald-500/30 dark:bg-emerald-950/30">
                <div className="text-xs font-medium text-emerald-800 dark:text-emerald-300">
                  Your Dealstra Net Payout (75%)
                </div>
                <div className="mt-2 font-mono text-3xl font-semibold text-emerald-700 tabular-nums dark:text-emerald-300">
                  {formatCurrency(dealstraPayout)}
                </div>
                <div className="mt-2 text-xs text-emerald-800/80 dark:text-emerald-300/80">
                  +{formatCurrency(founderAdvantage)} more cash kept vs legacy marketplaces
                </div>
              </div>

              <div className="rounded-2xl border border-border-hairline bg-canvas p-5">
                <div className="text-xs text-ink-muted">Legacy Marketplace (~35% Net)</div>
                <div className="mt-2 font-mono text-3xl font-semibold text-ink-muted tabular-nums">
                  {formatCurrency(legacyPayout)}
                </div>
                <div className="mt-2 text-xs text-ink-muted">
                  From {formatCurrency(grossSales)} gross cohort GMV
                </div>
              </div>

              <div className="rounded-2xl border border-border-hairline bg-canvas p-5 sm:col-span-2">
                <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                  <div>
                    <div className="text-xs font-medium text-ink">
                      Projected Year-2 Recurring Expansion ARR
                    </div>
                    <div className="mt-0.5 text-[11px] text-ink-muted">
                      Based on {upgradedAccounts} lifetime teams expanding to $1,200/yr enterprise
                      or add-on seat tiers
                    </div>
                  </div>
                  <div className="font-mono text-2xl font-semibold text-ink tabular-nums">
                    +{formatCurrency(projectedYear2Arr)}/yr
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3-Step SaaS Vetting Application Wizard */}
      <section id="apply" className="mx-auto max-w-4xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-border-hairline bg-surface p-6 sm:p-10">
          {submittedApp ? (
            <div className="text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
                <CheckCircle2 className="h-6 w-6" />
              </div>
              <div className="mt-4 font-mono text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                DOSSIER APPLICATION LOGGED · {submittedApp.id}
              </div>
              <h2 className="mt-2 text-2xl font-semibold text-ink">
                Thank you, {submittedApp.founderName}. {submittedApp.productName} is queued for
                technical audit.
              </h2>
              <p className="mx-auto mt-2 max-w-lg text-xs leading-relaxed text-ink-muted">
                Our engineering &amp; vetting committee reviews every cohort application within 72
                hours. You will receive sandbox load-testing instructions at{" "}
                <strong className="text-ink">{submittedApp.founderEmail}</strong>.
              </p>

              <div className="mx-auto mt-6 max-w-md rounded-2xl border border-border-hairline bg-canvas p-4 text-left text-xs">
                <div className="flex justify-between py-1">
                  <span className="text-ink-muted">Category</span>
                  <span className="font-medium text-ink">{submittedApp.category}</span>
                </div>
                <div className="flex justify-between py-1">
                  <span className="text-ink-muted">Proposed Entry Tier</span>
                  <span className="font-mono font-medium text-ink">
                    {formatCurrency(submittedApp.proposedTierPrice)} · Cap{" "}
                    {submittedApp.allocationCap} seats
                  </span>
                </div>
                <div className="flex justify-between py-1">
                  <span className="text-ink-muted">Status</span>
                  <span className="font-mono text-emerald-600 dark:text-emerald-400">
                    {submittedApp.status}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={resetForm}
                className="mt-6 rounded-xl border border-border-hairline bg-canvas px-4 py-2 text-xs font-medium text-ink hover:border-ink/30"
              >
                Submit Another Product
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <div className="flex flex-col justify-between gap-3 border-b border-border-hairline pb-5 sm:flex-row sm:items-center">
                <div>
                  <div className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                    <Award className="h-3.5 w-3.5" />
                    Cohort Audit Application
                  </div>
                  <h2 className="mt-1 text-2xl font-semibold text-ink">
                    Apply to Launch on Dealstra
                  </h2>
                </div>
                <div className="flex items-center gap-1.5 font-mono text-xs">
                  {[1, 2, 3].map((s) => (
                    <span
                      key={s}
                      className={cn(
                        "rounded-lg px-2.5 py-1",
                        step === s
                          ? "bg-ink font-semibold text-canvas"
                          : step > s
                            ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                            : "bg-subtle text-ink-muted"
                      )}
                    >
                      Step {s}/3
                    </span>
                  ))}
                </div>
              </div>

              {step === 1 && (
                <div className="mt-6 space-y-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="p-name" className="block text-xs font-medium text-ink">
                        SaaS Product Name *
                      </label>
                      <input
                        id="p-name"
                        required
                        type="text"
                        value={productName}
                        onChange={(e) => setProductName(e.target.value)}
                        placeholder="e.g. NexusFlow AI"
                        className="mt-1.5 w-full rounded-xl border border-border-hairline bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted focus:border-ink focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="p-url" className="block text-xs font-medium text-ink">
                        Product Website URL *
                      </label>
                      <input
                        id="p-url"
                        required
                        type="url"
                        value={websiteUrl}
                        onChange={(e) => setWebsiteUrl(e.target.value)}
                        placeholder="https://nexusflow.io"
                        className="mt-1.5 w-full rounded-xl border border-border-hairline bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted focus:border-ink focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="p-cat" className="block text-xs font-medium text-ink">
                        Primary Category
                      </label>
                      <select
                        id="p-cat"
                        value={category}
                        onChange={(e) => setCategory(e.target.value as DealCategory)}
                        className="mt-1.5 w-full rounded-xl border border-border-hairline bg-canvas px-3.5 py-2.5 text-sm text-ink focus:border-ink focus:outline-none"
                      >
                        {DEAL_CATEGORIES.map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="p-mrr" className="block text-xs font-medium text-ink">
                        Current Recurring Traction
                      </label>
                      <select
                        id="p-mrr"
                        value={currentMrr}
                        onChange={(e) => setCurrentMrr(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-border-hairline bg-canvas px-3.5 py-2.5 text-sm text-ink focus:border-ink focus:outline-none"
                      >
                        <option value="$5k–$25k MRR">$5k–$25k MRR</option>
                        <option value="$25k–$100k MRR">$25k–$100k MRR</option>
                        <option value="$100k+ MRR">$100k+ MRR</option>
                        <option value="Pre-launch (VC / Bootstrapped Funded)">
                          Pre-launch (VC / Bootstrapped Funded)
                        </option>
                      </select>
                    </div>
                  </div>

                  <div className="flex justify-end pt-3">
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-ink px-5 py-2.5 text-xs font-medium text-canvas"
                    >
                      <span>Continue to Tier Structure</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="mt-6 space-y-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="p-tier" className="block text-xs font-medium text-ink">
                        Proposed Tier 1 Entry Price (USD)
                      </label>
                      <input
                        id="p-tier"
                        type="number"
                        min={39}
                        max={499}
                        value={proposedTierPrice}
                        onChange={(e) => setProposedTierPrice(Number(e.target.value))}
                        className="mt-1.5 w-full rounded-xl border border-border-hairline bg-canvas px-3.5 py-2.5 font-mono text-sm text-ink focus:border-ink focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="p-cap" className="block text-xs font-medium text-ink">
                        Hard Cohort Allocation Cap
                      </label>
                      <input
                        id="p-cap"
                        type="number"
                        min={100}
                        max={5000}
                        step={50}
                        value={allocationCap}
                        onChange={(e) => setAllocationCap(Number(e.target.value))}
                        className="mt-1.5 w-full rounded-xl border border-border-hairline bg-canvas px-3.5 py-2.5 font-mono text-sm text-ink focus:border-ink focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="p-sla" className="block text-xs font-medium text-ink">
                      Committed Customer Support Response SLA
                    </label>
                    <select
                      id="p-sla"
                      value={supportSla}
                      onChange={(e) => setSupportSla(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-border-hairline bg-canvas px-3.5 py-2.5 text-sm text-ink focus:border-ink focus:outline-none"
                    >
                      <option value="< 4 business hours">&lt; 4 business hours</option>
                      <option value="< 12 business hours">&lt; 12 business hours</option>
                      <option value="< 24 hours">&lt; 24 hours</option>
                    </select>
                  </div>

                  <div className="flex justify-between pt-3">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="rounded-xl border border-border-hairline bg-canvas px-4 py-2.5 text-xs font-medium text-ink"
                    >
                      Back
                    </button>
                    <button
                      type="button"
                      onClick={() => setStep(3)}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-ink px-5 py-2.5 text-xs font-medium text-canvas"
                    >
                      <span>Continue to Verification</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="mt-6 space-y-5">
                  <div>
                    <div className="text-xs font-medium text-ink">
                      Security &amp; Compliance Attestations
                    </div>
                    <div className="mt-2.5 grid grid-cols-2 gap-2.5">
                      {["SOC2 Type II", "GDPR Compliant", "ISO 27001", "Zero AI Training"].map(
                        (item) => {
                          const checked = compliance.includes(item);
                          return (
                            <button
                              key={item}
                              type="button"
                              onClick={() => toggleCompliance(item)}
                              className={cn(
                                "flex items-center gap-2 rounded-xl border px-3 py-2.5 text-xs font-medium transition-colors",
                                checked
                                  ? "border-emerald-600/30 bg-emerald-50/70 text-emerald-800 dark:border-emerald-500/30 dark:bg-emerald-950/35 dark:text-emerald-300"
                                  : "border-border-hairline bg-canvas text-ink-muted"
                              )}
                            >
                              <Check className={cn("h-3.5 w-3.5", !checked && "opacity-20")} />
                              <span>{item}</span>
                            </button>
                          );
                        }
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="f-name" className="block text-xs font-medium text-ink">
                        Founder / Exec Name *
                      </label>
                      <input
                        id="f-name"
                        required
                        type="text"
                        value={founderName}
                        onChange={(e) => setFounderName(e.target.value)}
                        placeholder="Full legal name for KYC"
                        className="mt-1.5 w-full rounded-xl border border-border-hairline bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted focus:border-ink focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="f-email" className="block text-xs font-medium text-ink">
                        Work Email *
                      </label>
                      <input
                        id="f-email"
                        required
                        type="email"
                        value={founderEmail}
                        onChange={(e) => setFounderEmail(e.target.value)}
                        placeholder="founder@yourcompany.com"
                        className="mt-1.5 w-full rounded-xl border border-border-hairline bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted focus:border-ink focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="flex justify-between pt-3">
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="rounded-xl border border-border-hairline bg-canvas px-4 py-2.5 text-xs font-medium text-ink"
                    >
                      Back
                    </button>
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-xs font-semibold text-white transition-opacity hover:opacity-90"
                    >
                      <ShieldCheck className="h-4 w-4" />
                      <span>Submit Dossier Application</span>
                    </button>
                  </div>
                </div>
              )}
            </form>
          )}

          {/* Previously Submitted Applications Log */}
          {partnerApplications.length > 0 && (
            <div className="mt-8 border-t border-border-hairline pt-6">
              <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
                Your Logged Submissions ({partnerApplications.length})
              </div>
              <div className="mt-3 space-y-2.5">
                {partnerApplications.map((app) => (
                  <div
                    key={app.id}
                    className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-border-hairline bg-canvas px-4 py-3 text-xs"
                  >
                    <div>
                      <span className="font-semibold text-ink">{app.productName}</span>
                      <span className="text-ink-muted"> · {app.category}</span>
                    </div>
                    <div className="flex items-center gap-3 font-mono text-[11px]">
                      <span className="text-ink-muted">{app.id}</span>
                      <span className="rounded-full bg-emerald-500/12 px-2 py-0.5 text-emerald-700 dark:text-emerald-300">
                        {app.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
