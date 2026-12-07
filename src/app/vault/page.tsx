"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  Eye,
  EyeOff,
  HelpCircle,
  Lock,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Vault,
  X,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { cn, formatCurrency } from "@/lib/utils";
import { VaultLicense } from "@/types/deal";

export default function VaultPage() {
  const {
    vaultLicenses,
    toggleRedeemLicense,
    refundLicense,
    isSelectMember,
    pushToast,
  } = useStore();

  const [tab, setTab] = useState<"active" | "refunded">("active");
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [guideLicense, setGuideLicense] = useState<VaultLicense | null>(null);
  const [refundTarget, setRefundTarget] = useState<VaultLicense | null>(null);
  const [refundReason, setRefundReason] = useState("Didn't fit current team workflow");

  const activeLicenses = vaultLicenses.filter((l) => l.status === "active");
  const refundedLicenses = vaultLicenses.filter((l) => l.status === "refunded");

  const totalRetailAnnual = activeLicenses.reduce((sum, l) => sum + l.retailAnnualValue, 0);
  const totalPaid = activeLicenses.reduce((sum, l) => sum + l.pricePaid, 0);
  const threeYearSavings = Math.max(0, totalRetailAnnual * 3 - totalPaid);
  const activeEscrowCount = activeLicenses.filter((l) => l.escrowDaysRemaining > 0).length;

  const displayed = tab === "active" ? activeLicenses : refundedLicenses;

  const toggleReveal = (id: string) => {
    setRevealedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const maskKey = (key: string) => {
    const parts = key.split("-");
    if (parts.length < 4) return "DLS-••••-••••-XXXX";
    return `${parts[0]}-••••-••••-${parts[3]}`;
  };

  const handleCopy = async (id: string, key: string) => {
    try {
      await navigator.clipboard.writeText(key);
      setCopiedId(id);
      pushToast("License key copied to clipboard", key, "emerald");
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      pushToast("License key ready", key, "neutral");
    }
  };

  const handleConfirmRefund = (e: React.FormEvent) => {
    e.preventDefault();
    if (!refundTarget) return;
    refundLicense(refundTarget.id, refundReason);
    setRefundTarget(null);
  };

  return (
    <div className="bg-cinema-glow">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        {/* Header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
              <Vault className="h-3.5 w-3.5" />
              Buyer License Vault
            </div>
            <h1 className="mt-1.5 font-serif text-4xl tracking-tight text-ink sm:text-5xl">
              Your Permanent Software Portfolio
            </h1>
            <p className="mt-1.5 text-sm text-ink-muted">
              Every key is escrow-insured. Reveal keys, track redemption, or trigger an instant
              1-click Escrow refund anytime inside your protection window.
            </p>
          </div>

          <Link
            href="/#catalog"
            className="inline-flex items-center gap-1.5 rounded-xl bg-ink px-4 py-2.5 text-xs font-semibold text-canvas transition-opacity hover:opacity-90"
          >
            <span>Add More Tools</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* Portfolio KPI Cards */}
        <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
          <div className="glass-panel rounded-2xl p-5">
            <div className="text-xs text-ink-muted">Active Lifetime Licenses</div>
            <div className="mt-1.5 font-mono text-2xl font-semibold text-ink tabular-nums">
              {activeLicenses.length}
            </div>
            <div className="mt-1 text-[11px] text-emerald-600 dark:text-emerald-400">
              100% KYC &amp; Runway Audited
            </div>
          </div>

          <div className="glass-panel rounded-2xl p-5">
            <div className="text-xs text-ink-muted">Retail Annual Value Replaced</div>
            <div className="mt-1.5 font-mono text-2xl font-semibold text-ink tabular-nums">
              {formatCurrency(totalRetailAnnual)}/yr
            </div>
            <div className="mt-1 text-[11px] text-ink-muted">
              Acquired for {formatCurrency(totalPaid)} one-time
            </div>
          </div>

          <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-5">
            <div className="text-xs font-medium text-emerald-700 dark:text-emerald-300">
              Est. 3-Year Cash Saved
            </div>
            <div className="mt-1.5 font-mono text-2xl font-semibold text-emerald-600 tabular-nums dark:text-emerald-300">
              {formatCurrency(threeYearSavings)}
            </div>
            <div className="mt-1 text-[11px] text-emerald-700/80 dark:text-emerald-300/80">
              Zero recurring renewals
            </div>
          </div>

          <div className="glass-panel rounded-2xl p-5">
            <div className="text-xs text-ink-muted">Active Escrow Windows</div>
            <div className="mt-1.5 font-mono text-2xl font-semibold text-ink tabular-nums">
              {activeEscrowCount}
            </div>
            <div className="mt-1 text-[11px] text-ink-muted">
              {isSelectMember ? "90-Day Select Protection" : "60-Day Standard Escrow"}
            </div>
          </div>
        </div>

      {/* Tabs */}
      <div className="mt-8 flex items-center gap-2 border-b border-border-hairline pb-3">
        <button
          type="button"
          onClick={() => setTab("active")}
          className={cn(
            "rounded-xl px-4 py-2 text-xs font-semibold transition-colors",
            tab === "active"
              ? "bg-ink text-canvas"
              : "border border-border-hairline bg-surface text-ink-muted hover:text-ink"
          )}
        >
          Active Licenses ({activeLicenses.length})
        </button>
        <button
          type="button"
          onClick={() => setTab("refunded")}
          className={cn(
            "rounded-xl px-4 py-2 text-xs font-semibold transition-colors",
            tab === "refunded"
              ? "bg-ink text-canvas"
              : "border border-border-hairline bg-surface text-ink-muted hover:text-ink"
          )}
        >
          Refunded via Escrow ({refundedLicenses.length})
        </button>
      </div>

      {/* License List */}
      {displayed.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-border-hairline bg-surface p-12 text-center">
          <h3 className="text-base font-semibold text-ink">
            {tab === "active"
              ? "No active licenses in your Vault yet"
              : "No Escrow refunds processed"}
          </h3>
          <p className="mt-1.5 text-xs text-ink-muted">
            {tab === "active"
              ? "Explore our curated SaaS cohort to mint your first lifetime key."
              : "Any license refunded within your 60/90-day Escrow window appears here."}
          </p>
          {tab === "active" && (
            <Link
              href="/#catalog"
              className="mt-5 inline-flex items-center gap-1.5 rounded-xl bg-ink px-4 py-2.5 text-xs font-medium text-canvas"
            >
              <span>Explore Marketplace</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          )}
        </div>
      ) : (
        <div className="mt-6 space-y-4">
          {displayed.map((lic) => {
            const revealed = Boolean(revealedIds[lic.id]);
            const escrowPct = Math.round((lic.escrowDaysRemaining / lic.escrowDaysTotal) * 100);

            return (
              <div
                key={lic.id}
                className="glass-panel rounded-2xl p-5 sm:p-6"
              >
                <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <Link
                        href={`/deals/${lic.dealSlug}`}
                        className="text-lg font-semibold text-ink hover:underline"
                      >
                        {lic.dealName}
                      </Link>
                      <span className="rounded-md border border-border-hairline bg-subtle px-2 py-0.5 text-[11px] font-medium text-ink-muted">
                        {lic.tierName}
                      </span>
                      {lic.status === "active" ? (
                        <span
                          className={cn(
                            "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold",
                            lic.redeemed
                              ? "bg-emerald-500/12 text-emerald-700 dark:text-emerald-300"
                              : "bg-amber-500/12 text-amber-800 dark:text-amber-300"
                          )}
                        >
                          {lic.redeemed ? (
                            <>
                              <CheckCircle2 className="h-3 w-3" />
                              Redeemed
                            </>
                          ) : (
                            <>
                              <Sparkles className="h-3 w-3" />
                              Ready to Redeem
                            </>
                          )}
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 rounded-full bg-subtle px-2.5 py-0.5 font-mono text-[10px] font-semibold text-ink-muted">
                          <RotateCcw className="h-3 w-3" />
                          Escrow Refunded ({lic.refundedAt})
                        </span>
                      )}
                    </div>

                    <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-ink-muted">
                      <span>{lic.category}</span>
                      <span>Purchased {lic.purchasedAt}</span>
                      <span className="font-mono text-ink tabular-nums">
                        Paid {formatCurrency(lic.pricePaid)} (saves{" "}
                        {formatCurrency(lic.retailAnnualValue)}/yr)
                      </span>
                    </div>
                  </div>

                  {/* License Key Box */}
                  {lic.status === "active" && (
                    <div className="flex flex-wrap items-center gap-2">
                      <div className="flex items-center gap-2 rounded-xl border border-border-hairline bg-canvas px-3 py-2">
                        <code className="font-mono text-xs font-medium text-ink">
                          {revealed ? lic.licenseKey : maskKey(lic.licenseKey)}
                        </code>
                        <button
                          type="button"
                          onClick={() => toggleReveal(lic.id)}
                          aria-label={revealed ? "Hide license key" : "Reveal license key"}
                          className="rounded p-1 text-ink-muted hover:bg-subtle hover:text-ink"
                        >
                          {revealed ? (
                            <EyeOff className="h-3.5 w-3.5" />
                          ) : (
                            <Eye className="h-3.5 w-3.5" />
                          )}
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleCopy(lic.id, lic.licenseKey)}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-ink px-3.5 py-2 text-xs font-medium text-canvas transition-opacity hover:opacity-90"
                      >
                        {copiedId === lic.id ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-emerald-400" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" />
                            <span>Copy Key</span>
                          </>
                        )}
                      </button>
                    </div>
                  )}
                </div>

                {/* Bottom Controls & Escrow Countdown */}
                {lic.status === "active" ? (
                  <div className="mt-5 flex flex-col justify-between gap-4 border-t border-border-hairline pt-4 sm:flex-row sm:items-center">
                    <div className="flex-1 max-w-md">
                      <div className="flex items-center justify-between text-[11px]">
                        <span className="inline-flex items-center gap-1 font-medium text-emerald-700 dark:text-emerald-300">
                          <ShieldCheck className="h-3.5 w-3.5" />
                          Escrow Refund Protection Active
                        </span>
                        <span className="font-mono text-ink-muted tabular-nums">
                          {lic.escrowDaysRemaining} of {lic.escrowDaysTotal} days left
                        </span>
                      </div>
                      <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-subtle">
                        <div
                          className="h-full rounded-full bg-emerald-600 dark:bg-emerald-400"
                          style={{ width: `${escrowPct}%` }}
                        />
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setGuideLicense(lic)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-border-hairline bg-canvas px-3 py-1.5 text-xs font-medium text-ink-muted transition-colors hover:text-ink"
                      >
                        <HelpCircle className="h-3.5 w-3.5" />
                        <span>Redemption Steps</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => toggleRedeemLicense(lic.id)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-border-hairline bg-canvas px-3 py-1.5 text-xs font-medium text-ink transition-colors hover:border-ink/30"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                        <span>{lic.redeemed ? "Redeemed ✓" : "Mark Redeemed"}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setRefundTarget(lic)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-rose-500/25 bg-rose-500/5 px-3 py-1.5 text-xs font-medium text-rose-700 transition-colors hover:bg-rose-500/10 dark:text-rose-300"
                      >
                        <RotateCcw className="h-3.5 w-3.5" />
                        <span>1-Click Escrow Refund</span>
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="mt-4 border-t border-border-hairline pt-3 text-xs text-ink-muted">
                    Refund reason logged: <strong className="text-ink">{lic.refundReason}</strong> ·{" "}
                    {formatCurrency(lic.pricePaid)} returned directly from segregated Dealstra Escrow.
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Redemption Steps Modal */}
      {guideLicense && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true">
          <div
            onClick={() => setGuideLicense(null)}
            className="fixed inset-0 bg-black/45 backdrop-blur-xs"
          />
          <div className="relative z-10 w-full max-w-md rounded-2xl border border-border-hairline bg-surface p-6 shadow-2xl animate-scale-in">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-semibold text-ink">
                Redeem {guideLicense.dealName}
              </h2>
              <button
                type="button"
                onClick={() => setGuideLicense(null)}
                aria-label="Close redemption steps"
                className="rounded-lg p-1 text-ink-muted hover:bg-subtle hover:text-ink"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <ol className="mt-4 space-y-3">
              {guideLicense.redemptionSteps.map((step, idx) => (
                <li
                  key={step}
                  className="flex items-start gap-3 rounded-xl border border-border-hairline bg-canvas p-3 text-xs text-ink"
                >
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-ink font-mono text-[10px] font-semibold text-canvas">
                    {idx + 1}
                  </span>
                  <span className="leading-relaxed">{step}</span>
                </li>
              ))}
            </ol>
            <button
              type="button"
              onClick={() => setGuideLicense(null)}
              className="mt-5 w-full rounded-xl bg-ink py-2.5 text-xs font-medium text-canvas"
            >
              Done
            </button>
          </div>
        </div>
      )}

      {/* 1-Click Escrow Refund Modal */}
      {refundTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true">
          <div
            onClick={() => setRefundTarget(null)}
            className="fixed inset-0 bg-black/45 backdrop-blur-xs"
          />
          <form
            onSubmit={handleConfirmRefund}
            className="relative z-10 w-full max-w-md rounded-2xl border border-border-hairline bg-surface p-6 shadow-2xl animate-scale-in"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Lock className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                <h2 className="text-base font-semibold text-ink">Instant Escrow Refund</h2>
              </div>
              <button
                type="button"
                onClick={() => setRefundTarget(null)}
                aria-label="Close refund dialog"
                className="rounded-lg p-1 text-ink-muted hover:bg-subtle hover:text-ink"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-2 text-xs leading-relaxed text-ink-muted">
              No support tickets required. Because{" "}
              <strong className="text-ink">{refundTarget.dealName}</strong> is inside your{" "}
              {refundTarget.escrowDaysTotal}-day Escrow window ({refundTarget.escrowDaysRemaining}{" "}
              days left),{" "}
              <strong className="font-mono text-ink">
                {formatCurrency(refundTarget.pricePaid)}
              </strong>{" "}
              will be released directly back to your payment method.
            </p>

            <div className="mt-4">
              <label htmlFor="refund-reason" className="block text-xs font-medium text-ink">
                Optional feedback for our audit team
              </label>
              <select
                id="refund-reason"
                value={refundReason}
                onChange={(e) => setRefundReason(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-border-hairline bg-canvas px-3 py-2 text-xs text-ink focus:border-ink focus:outline-none"
              >
                <option value="Didn't fit current team workflow">
                  Didn&apos;t fit current team workflow
                </option>
                <option value="Missing required enterprise integration">
                  Missing required enterprise integration
                </option>
                <option value="Duplicate purchase / tier change">
                  Duplicate purchase / upgrading tier
                </option>
                <option value="Switched internal stack">Switched internal stack</option>
              </select>
            </div>

            <div className="mt-5 flex gap-2.5">
              <button
                type="button"
                onClick={() => setRefundTarget(null)}
                className="flex-1 rounded-xl border border-border-hairline bg-canvas py-2.5 text-xs font-medium text-ink"
              >
                Keep License
              </button>
              <button
                type="submit"
                className="flex-1 rounded-xl bg-rose-600 py-2.5 text-xs font-semibold text-white transition-opacity hover:opacity-90"
              >
                Refund {formatCurrency(refundTarget.pricePaid)} Now
              </button>
            </div>
          </form>
        </div>
      )}
      </div>
    </div>
  );
}
