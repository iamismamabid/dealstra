"use client";

import React from "react";
import { CheckCircle2, Sparkles, X } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { cn } from "@/lib/utils";

export function ToastContainer() {
  const { toasts, dismissToast } = useStore();

  if (toasts.length === 0) return null;

  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed right-4 bottom-20 z-50 flex w-full max-w-sm flex-col gap-2 sm:right-6 sm:bottom-6"
    >
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={cn(
            "pointer-events-auto animate-slide-in-right flex items-start gap-3 rounded-xl border p-3.5 shadow-lg backdrop-blur-xl",
            "border-border-hairline bg-surface/95 text-ink"
          )}
        >
          <span
            className={cn(
              "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full",
              toast.tone === "gold"
                ? "bg-amber-500/15 text-amber-700 dark:text-amber-300"
                : toast.tone === "emerald"
                  ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
                  : "bg-subtle text-ink-muted"
            )}
          >
            {toast.tone === "gold" ? (
              <Sparkles className="h-3.5 w-3.5" />
            ) : (
              <CheckCircle2 className="h-3.5 w-3.5" />
            )}
          </span>
          <div className="min-w-0 flex-1">
            <div className="text-xs font-semibold text-ink">{toast.title}</div>
            {toast.description && (
              <div className="mt-0.5 text-xs text-ink-muted">{toast.description}</div>
            )}
          </div>
          <button
            type="button"
            onClick={() => dismissToast(toast.id)}
            aria-label="Dismiss notification"
            className="rounded p-0.5 text-ink-muted transition-colors hover:bg-subtle hover:text-ink"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      ))}
    </div>
  );
}
