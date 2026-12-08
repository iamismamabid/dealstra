"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  Loader2,
  Lock,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Trash2,
  X,
} from "lucide-react";
import { getDealBySlug } from "@/data/deals";
import { useStore } from "@/context/StoreContext";
import { applySelectDiscount, formatCurrency } from "@/lib/utils";
import { VaultLicense } from "@/types/deal";

export function CartDrawer() {
  const {
    cart,
    cartOpen,
    setCartOpen,
    removeFromCart,
    updateQuantity,
    checkout,
    isSelectMember,
    toggleSelectMember,
    capabilities,
    pushToast,
  } = useStore();

  const [mintedReceipt, setMintedReceipt] = useState<VaultLicense[] | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  if (!cartOpen) return null;

  const resolvedItems = cart
    .map((item) => {
      const deal = getDealBySlug(item.dealSlug);
      const tier = deal?.tiers.find((t) => t.id === item.tierId);
      if (!deal || !tier) return null;
      return { item, deal, tier };
    })
    .filter((entry): entry is NonNullable<typeof entry> => entry !== null);

  const rawSubtotal = resolvedItems.reduce(
    (sum, entry) => sum + entry.tier.price * entry.item.quantity,
    0
  );
  const discountedTotal = resolvedItems.reduce(
    (sum, entry) =>
      sum + applySelectDiscount(entry.tier.price, isSelectMember) * entry.item.quantity,
    0
  );
  const selectSavings = rawSubtotal - discountedTotal;
  const retailAnnualTotal = resolvedItems.reduce(
    (sum, entry) => sum + entry.tier.retailAnnualValue * entry.item.quantity,
    0
  );

  const handleClose = () => {
    setCartOpen(false);
    setMintedReceipt(null);
  };

  const handleCheckout = async () => {
    setSubmitting(true);
    try {
      const result = await checkout();
      if (result.mode === "escrow_demo" && result.licenses && result.licenses.length > 0) {
        setMintedReceipt(result.licenses);
      } else if (result.error) {
        pushToast("Checkout notice", result.error, "neutral");
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopyKey = async (id: string, key: string) => {
    try {
      await navigator.clipboard.writeText(key);
      setCopiedId(id);
      pushToast("License key copied", key, "emerald");
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      pushToast("Copy ready", key, "neutral");
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag"
    >
      <div
        onClick={handleClose}
        className="fixed inset-0 bg-black/45 backdrop-blur-xs transition-opacity"
      />

      <aside className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-border-hairline bg-surface shadow-2xl animate-slide-in-right">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-border-hairline px-5 py-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-4 w-4 text-ink" />
            <h2 className="text-sm font-semibold text-ink">
              {mintedReceipt ? "Escrow Checkout Confirmed" : "Escrow-Protected Bag"}
            </h2>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close bag"
            className="rounded-lg p-1.5 text-ink-muted transition-colors hover:bg-subtle hover:text-ink"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Receipt View After Checkout */}
        {mintedReceipt ? (
          <div className="flex flex-1 flex-col justify-between overflow-y-auto p-5">
            <div>
              <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-4">
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
                  <div>
                    <div className="text-sm font-semibold text-ink">
                      {mintedReceipt.length} Lifetime{" "}
                      {mintedReceipt.length === 1 ? "License" : "Licenses"} Activated
                    </div>
                    <div className="text-xs text-ink-muted">
                      Secured with {isSelectMember ? "90-day" : "60-day"} instant Escrow protection.
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-5 space-y-3">
                <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
                  Minted License Keys
                </div>
                {mintedReceipt.map((lic) => (
                  <div
                    key={lic.id}
                    className="rounded-xl border border-border-hairline bg-subtle p-3.5"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-ink">{lic.dealName}</span>
                      <span className="text-[11px] text-ink-muted">{lic.tierName}</span>
                    </div>
                    <div className="mt-2.5 flex items-center justify-between gap-2 rounded-lg border border-border-hairline bg-surface px-3 py-2">
                      <code className="font-mono text-xs font-medium text-ink">
                        {lic.licenseKey}
                      </code>
                      <button
                        type="button"
                        onClick={() => handleCopyKey(lic.id, lic.licenseKey)}
                        className="inline-flex items-center gap-1 rounded bg-subtle px-2 py-1 text-[11px] font-medium text-ink transition-colors hover:bg-ink hover:text-canvas"
                      >
                        {copiedId === lic.id ? (
                          <>
                            <Check className="h-3 w-3 text-emerald-500" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3 w-3" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 space-y-2.5 border-t border-border-hairline pt-4">
              <Link
                href="/vault"
                onClick={handleClose}
                className="btn-orange-cta flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition-all"
              >
                <span>Open My License Vault</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <button
                type="button"
                onClick={handleClose}
                className="w-full rounded-xl border border-border-hairline bg-subtle px-4 py-2.5 text-xs font-medium text-ink-muted transition-colors hover:text-ink"
              >
                Continue Exploring
              </button>
            </div>
          </div>
        ) : resolvedItems.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center p-8 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-border-hairline bg-subtle text-ink-muted">
              <ShoppingBag className="h-5 w-5" />
            </div>
            <h3 className="mt-4 text-sm font-semibold text-ink">Your bag is empty</h3>
            <p className="mt-1.5 max-w-xs text-xs leading-relaxed text-ink-muted">
              Every Dealstra license is audited across 5 technical pillars and backed by automated
              Escrow refunds.
            </p>
            <Link
              href="/#catalog"
              onClick={handleClose}
              className="btn-orange-cta mt-5 inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-semibold"
            >
              <span>Browse Audited Deals</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        ) : (
          <>
            <div className="flex-1 space-y-3 overflow-y-auto p-5">
              {/* Select Membership Dynamic Banner */}
              <div
                className={
                  isSelectMember
                    ? "rounded-xl border border-amber-500/30 bg-amber-500/10 p-3"
                    : "rounded-xl border border-border-hairline bg-subtle p-3"
                }
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Sparkles className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400" />
                    <span className="text-xs font-semibold text-ink">
                      {isSelectMember
                        ? "Dealstra Select Active (-10%)"
                        : "Unlock 10% Off + 90-Day Escrow"}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => void toggleSelectMember()}
                    className="rounded-lg border border-border-hairline bg-surface px-2 py-1 text-[11px] font-medium text-ink transition-colors hover:border-ink/30"
                  >
                    {isSelectMember ? "Pause Pass" : "Preview Select"}
                  </button>
                </div>
              </div>

              {resolvedItems.map(({ item, deal, tier }) => {
                const unitPrice = applySelectDiscount(tier.price, isSelectMember);
                return (
                  <div
                    key={`${deal.slug}-${tier.id}`}
                    className="rounded-xl border border-border-hairline bg-subtle p-3.5"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <Link
                          href={`/deals/${deal.slug}`}
                          onClick={handleClose}
                          className="text-sm font-semibold text-ink hover:underline"
                        >
                          {deal.name}
                        </Link>
                        <div className="mt-0.5 text-xs text-ink-muted">{tier.name}</div>
                        <div className="mt-1 font-mono text-[10px] text-emerald-600 dark:text-emerald-400">
                          {tier.seats} · Trust {deal.audit.overallScore}/100
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-mono text-sm font-semibold text-ink tabular-nums">
                          {formatCurrency(unitPrice * item.quantity)}
                        </div>
                        {isSelectMember && (
                          <div className="font-mono text-[10px] text-ink-muted line-through tabular-nums">
                            {formatCurrency(tier.price * item.quantity)}
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="mt-3 flex items-center justify-between border-t border-border-hairline pt-2.5">
                      <div className="inline-flex items-center rounded-lg border border-border-hairline bg-surface">
                        <button
                          type="button"
                          onClick={() => updateQuantity(deal.slug, tier.id, item.quantity - 1)}
                          aria-label="Decrease quantity"
                          className="p-1.5 text-ink-muted hover:text-ink"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="px-2.5 font-mono text-xs font-medium text-ink tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(deal.slug, tier.id, item.quantity + 1)}
                          aria-label="Increase quantity"
                          className="p-1.5 text-ink-muted hover:text-ink"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => removeFromCart(deal.slug, tier.id)}
                        className="inline-flex items-center gap-1 text-xs text-ink-muted transition-colors hover:text-rose-600 dark:hover:text-rose-400"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        <span>Remove</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Footer Totals & Escrow Checkout */}
            <div className="border-t border-border-hairline bg-subtle p-5">
              <div className="space-y-2 text-xs">
                <div className="flex justify-between text-ink-muted">
                  <span>Retail Annual Value Replaced</span>
                  <span className="font-mono tabular-nums">
                    {formatCurrency(retailAnnualTotal)}/yr
                  </span>
                </div>
                {selectSavings > 0 && (
                  <div className="flex justify-between text-amber-700 dark:text-amber-300">
                    <span>Dealstra Select Savings (10%)</span>
                    <span className="font-mono tabular-nums">
                      -{formatCurrency(selectSavings)}
                    </span>
                  </div>
                )}
                <div className="flex justify-between border-t border-border-hairline pt-2 text-sm font-semibold text-ink">
                  <span>One-Time Total</span>
                  <span className="font-mono tabular-nums">{formatCurrency(discountedTotal)}</span>
                </div>
              </div>

              <button
                type="button"
                disabled={submitting}
                onClick={() => void handleCheckout()}
                className="btn-orange-cta mt-4 flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition-all disabled:opacity-60"
              >
                {submitting ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Lock className="h-3.5 w-3.5" />
                )}
                <span>
                  {capabilities.stripeConfigured
                    ? "Proceed to Stripe Checkout"
                    : "Complete Escrow Checkout"}
                </span>
              </button>

              <div className="mt-3 flex items-center justify-center gap-1.5 text-[11px] text-ink-muted">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                <span>
                  {isSelectMember ? "90-day" : "60-day"} 1-click refund held in segregated escrow
                </span>
              </div>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
