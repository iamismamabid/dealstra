"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Command,
  Menu,
  Moon,
  Search,
  ShoppingBag,
  Sparkles,
  Sun,
  Vault,
  X,
} from "lucide-react";
import { Logo } from "@/components/Logo";
import { useStore } from "@/context/StoreContext";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const {
    theme,
    toggleTheme,
    cartCount,
    setCartOpen,
    setCommandOpen,
    vaultLicenses,
    isSelectMember,
  } = useStore();

  const activeLicensesCount = vaultLicenses.filter((l) => l.status === "active").length;

  const navLinks = [
    { href: "/", label: "Explore" },
    { href: "/trust", label: "Trust & Vetting" },
    { href: "/partners", label: "For Founders" },
    { href: "/membership", label: "Select Pass", isGold: true },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-border-hairline bg-canvas/75 backdrop-blur-2xl">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-ink/10 to-transparent dark:via-white/15"
      />

      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-7">
          <Link href="/" className="group flex items-center" onClick={() => setMobileOpen(false)}>
            <Logo />
          </Link>

          <nav className="hidden items-center gap-1 md:flex" aria-label="Primary navigation">
            {navLinks.map((link) => {
              const active =
                link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium transition-colors",
                    active
                      ? "bg-subtle text-ink shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]"
                      : "text-ink-muted hover:bg-subtle/60 hover:text-ink"
                  )}
                >
                  {link.isGold && (
                    <Sparkles
                      className={cn(
                        "h-3.5 w-3.5",
                        isSelectMember
                          ? "text-amber-500 dark:text-amber-300"
                          : "text-amber-600/80 dark:text-amber-300/80"
                      )}
                    />
                  )}
                  <span>{link.label}</span>
                  {link.isGold && isSelectMember && (
                    <span className="rounded-full bg-amber-500/20 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-amber-700 dark:text-amber-300">
                      ON
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Right Controls */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setCommandOpen(true)}
            className="hidden items-center gap-2.5 rounded-lg border border-border-hairline bg-surface/80 px-3 py-1.5 text-xs text-ink-muted transition-colors hover:border-ink/25 hover:text-ink sm:inline-flex"
            aria-label="Open quick search"
          >
            <Search className="h-3.5 w-3.5" />
            <span>Search deals...</span>
            <kbd className="inline-flex items-center gap-0.5 rounded border border-border-hairline bg-subtle px-1.5 py-0.5 font-mono text-[10px] text-ink-muted">
              <Command className="h-2.5 w-2.5" />K
            </kbd>
          </button>

          <button
            type="button"
            onClick={() => setCommandOpen(true)}
            aria-label="Search deals"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border-hairline bg-surface text-ink-muted transition-colors hover:text-ink sm:hidden"
          >
            <Search className="h-4 w-4" />
          </button>

          <Link
            href="/vault"
            className={cn(
              "hidden items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors sm:inline-flex",
              pathname.startsWith("/vault")
                ? "border-emerald-500/40 bg-subtle text-ink"
                : "border-border-hairline bg-surface/80 text-ink hover:border-ink/25"
            )}
          >
            <Vault className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
            <span>My Vault</span>
            <span className="rounded-full bg-emerald-500/15 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-emerald-700 tabular-nums dark:text-emerald-300">
              {activeLicensesCount}
            </span>
          </Link>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle color theme"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border-hairline bg-surface/80 text-ink-muted transition-colors hover:border-ink/25 hover:text-ink"
          >
            {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={() => setCartOpen(true)}
            aria-label="Open shopping bag"
            className="relative inline-flex h-9 items-center gap-1.5 rounded-lg bg-ink px-3.5 text-xs font-semibold text-canvas shadow-xs transition-opacity hover:opacity-90"
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Bag</span>
            <span className="inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-emerald-500 px-1 font-mono text-[10px] font-semibold text-white tabular-nums">
              {cartCount}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle mobile menu"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border-hairline bg-surface text-ink md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-border-hairline bg-canvas/95 px-4 py-4 backdrop-blur-xl md:hidden">
          <div className="flex flex-col gap-1.5">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  "flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium",
                  pathname === link.href ? "bg-subtle text-ink" : "text-ink-muted hover:bg-subtle/60"
                )}
              >
                <span>{link.label}</span>
                {link.isGold && isSelectMember && (
                  <span className="rounded-full bg-amber-500/20 px-2 py-0.5 font-mono text-[10px] font-semibold text-amber-700 dark:text-amber-300">
                    Active
                  </span>
                )}
              </Link>
            ))}
            <Link
              href="/vault"
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium text-ink hover:bg-subtle/60"
            >
              <span className="inline-flex items-center gap-2">
                <Vault className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                My License Vault
              </span>
              <span className="font-mono text-xs text-emerald-600 dark:text-emerald-400">
                {activeLicensesCount} active
              </span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
