"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Building2,
  CornerDownLeft,
  Moon,
  Search,
  ShieldCheck,
  Sparkles,
  Sun,
  Vault,
  X,
} from "lucide-react";
import { DEALS } from "@/data/deals";
import { useStore } from "@/context/StoreContext";
import { applySelectDiscount, cn, formatCurrency } from "@/lib/utils";

interface QuickItem {
  id: string;
  label: string;
  sublabel: string;
  badge?: string;
  action: () => void;
  icon: React.ReactNode;
}

export function CommandPalette() {
  const { commandOpen, setCommandOpen } = useStore();
  if (!commandOpen) return null;
  return <CommandPaletteDialog onClose={() => setCommandOpen(false)} />;
}

function CommandPaletteDialog({ onClose }: { onClose: () => void }) {
  const router = useRouter();
  const { isSelectMember, theme, toggleTheme } = useStore();
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => inputRef.current?.focus(), 20);
    return () => window.clearTimeout(timer);
  }, []);

  const items: QuickItem[] = useMemo(() => {
    const q = query.trim().toLowerCase();

    const matchedDeals: QuickItem[] = DEALS.filter((d) => {
      if (!q) return true;
      return (
        d.name.toLowerCase().includes(q) ||
        d.category.toLowerCase().includes(q) ||
        d.tagline.toLowerCase().includes(q) ||
        d.audit.complianceBadges.some((b) => b.toLowerCase().includes(q))
      );
    })
      .slice(0, q ? 8 : 5)
      .map((deal) => {
        const entryPrice = applySelectDiscount(deal.tiers[0].price, isSelectMember);
        return {
          id: `deal-${deal.slug}`,
          label: deal.name,
          sublabel: `${deal.category} · ${deal.tagline}`,
          badge: `${deal.audit.overallScore}/100 · ${formatCurrency(entryPrice)}`,
          icon: <ShieldCheck className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />,
          action: () => {
            onClose();
            router.push(`/deals/${deal.slug}`);
          },
        };
      });

    const navActions: QuickItem[] = [
      {
        id: "nav-vault",
        label: "Open My License Vault",
        sublabel: "View minted license keys, redemption steps & 1-click Escrow refunds",
        icon: <Vault className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />,
        action: () => {
          onClose();
          router.push("/vault");
        },
      },
      {
        id: "nav-trust",
        label: "Trust & 5-Step Vetting Protocol",
        sublabel: "Inspect audit methodology & No-Abandonware Replacement Pledge",
        icon: <ShieldCheck className="h-4 w-4 text-ink-muted" />,
        action: () => {
          onClose();
          router.push("/trust");
        },
      },
      {
        id: "nav-partners",
        label: "Founder Partner Portal",
        sublabel: "75/25 revenue payout calculator & SaaS vetting submission",
        icon: <Building2 className="h-4 w-4 text-ink-muted" />,
        action: () => {
          onClose();
          router.push("/partners");
        },
      },
      {
        id: "nav-select",
        label: "Dealstra Select Membership",
        sublabel: "Activate 10% storewide savings & 90-day Escrow window",
        icon: <Sparkles className="h-4 w-4 text-amber-600 dark:text-amber-400" />,
        action: () => {
          onClose();
          router.push("/membership");
        },
      },
      {
        id: "action-theme",
        label: `Switch to ${theme === "dark" ? "Light Editorial" : "Obsidian Dark"} Theme`,
        sublabel: "Change visual appearance immediately",
        icon:
          theme === "dark" ? (
            <Sun className="h-4 w-4 text-amber-400" />
          ) : (
            <Moon className="h-4 w-4 text-ink-muted" />
          ),
        action: () => {
          toggleTheme();
          onClose();
        },
      },
    ].filter(
      (item) =>
        !q ||
        item.label.toLowerCase().includes(q) ||
        item.sublabel.toLowerCase().includes(q)
    );

    return [...matchedDeals, ...navActions];
  }, [query, isSelectMember, router, onClose, theme, toggleTheme]);

  const safeIndex = items.length > 0 ? Math.min(activeIndex, items.length - 1) : 0;

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") {
      onClose();
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((prev) => (items.length ? (prev + 1) % items.length : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((prev) => (items.length ? (prev - 1 + items.length) % items.length : 0));
    } else if (e.key === "Enter" && items[safeIndex]) {
      e.preventDefault();
      items[safeIndex].action();
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-20 sm:pt-28"
      role="dialog"
      aria-modal="true"
      aria-label="Quick Search Command Palette"
      onKeyDown={handleKeyDown}
    >
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/45 backdrop-blur-xs"
      />

      <div className="relative z-10 w-full max-w-xl overflow-hidden rounded-2xl border border-border-hairline bg-surface shadow-2xl animate-scale-in">
        <div className="flex items-center gap-3 border-b border-border-hairline px-4 py-3.5">
          <Search className="h-4 w-4 shrink-0 text-ink-muted" />
          <input
            ref={inputRef}
            id="command-search"
            name="commandSearch"
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            placeholder="Search audited SaaS tools, SOC2 compliance, or jump to Vault..."
            className="w-full bg-transparent text-sm text-ink placeholder:text-ink-muted focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close command palette"
            className="rounded-md p-1 text-ink-muted hover:bg-subtle hover:text-ink"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-96 overflow-y-auto p-2">
          {items.length === 0 ? (
            <div className="py-10 text-center text-xs text-ink-muted">
              No curated deals or destinations matched &ldquo;{query}&rdquo;.
            </div>
          ) : (
            items.map((item, idx) => {
              const selected = idx === safeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={item.action}
                  className={cn(
                    "flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition-colors",
                    selected ? "bg-subtle text-ink" : "text-ink-muted hover:bg-subtle/50"
                  )}
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-border-hairline bg-canvas">
                      {item.icon}
                    </span>
                    <div className="min-w-0">
                      <div className="truncate text-sm font-medium text-ink">{item.label}</div>
                      <div className="truncate text-xs text-ink-muted">{item.sublabel}</div>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-2">
                    {item.badge && (
                      <span className="rounded-full border border-border-hairline bg-canvas px-2 py-0.5 font-mono text-[11px] font-medium text-ink tabular-nums">
                        {item.badge}
                      </span>
                    )}
                    {selected ? (
                      <CornerDownLeft className="h-3.5 w-3.5 text-ink-muted" />
                    ) : (
                      <ArrowRight className="h-3.5 w-3.5 opacity-40" />
                    )}
                  </div>
                </button>
              );
            })
          )}
        </div>

        <div className="flex items-center justify-between border-t border-border-hairline bg-canvas px-4 py-2 font-mono text-[10px] text-ink-muted">
          <span>↑↓ Navigate · ↵ Open · Esc Close</span>
          <span>12 Audited Cohort Deals</span>
        </div>
      </div>
    </div>
  );
}
