"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ShieldCheck } from "lucide-react";
import { useStore } from "@/context/StoreContext";

export default function CheckoutSuccessPage() {
  const { clearCart, refreshAuth } = useStore();

  useEffect(() => {
    clearCart();
    void refreshAuth();
  }, [clearCart, refreshAuth]);

  return (
    <div className="bg-cinema-glow flex min-h-[calc(100vh-8rem)] items-center justify-center px-4 py-16">
      <div className="glass-panel max-w-lg rounded-3xl p-8 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
          <CheckCircle2 className="h-7 w-7" />
        </div>

        <h1 className="mt-5 font-serif text-4xl tracking-tight text-ink">
          Payment Confirmed &amp; Escrow Locked
        </h1>
        <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
          Your lifetime license keys have been minted and stored in your Dealstra Buyer Vault with
          segregated Escrow refund protection.
        </p>

        <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-medium text-emerald-700 dark:text-emerald-300">
          <ShieldCheck className="h-4 w-4" />
          <span>Instant 1-Click Escrow Refund Window Active</span>
        </div>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Link
            href="/vault"
            className="btn-orange-cta inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold"
          >
            <span>Open My License Vault</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/"
            className="inline-flex items-center justify-center rounded-xl border border-border-hairline bg-surface px-6 py-3 text-sm font-medium text-ink"
          >
            Back to Marketplace
          </Link>
        </div>
      </div>
    </div>
  );
}
