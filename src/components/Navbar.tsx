"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowRight,
  Command,
  LogOut,
  Menu,
  Moon,
  Search,
  ShoppingBag,
  Sparkles,
  Sun,
  User,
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
    user,
    logout,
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
    <div className="sticky top-0 z-40">
      {/* Top Deep Emerald-Charcoal Partner Announcement Ribbon */}
      <div className="border-b border-emerald-500/20 bg-[#06231B] px-3 py-1.5 text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-2 text-[11px] sm:justify-between sm:px-3 lg:px-5">
          <div className="flex flex-wrap items-center justify-center gap-2">
            <span className="rounded bg-emerald-500 px-2 py-0.5 font-mono text-[10px] font-bold tracking-wider text-slate-950 uppercase">
              Partner Program
            </span>
            <span className="font-medium tracking-wide text-emerald-50">
              EARN 75% FOUNDER REVENUE SPLIT · ZERO LISTING FEES
            </span>
          </div>

          <div className="hidden items-center gap-2.5 md:flex">
            <span className="rounded bg-blue-600 px-2.5 py-0.5 text-[11px] font-semibold text-white">
              60-Day Escrow Protected · Top 4.1% Audited
            </span>
            <Link
              href="/partners"
              className="inline-flex items-center gap-1 rounded bg-emerald-500 px-2.5 py-0.5 font-semibold text-slate-950 transition-opacity hover:opacity-90"
            >
              <span>Launch &amp; Earn 75%</span>
              <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
        </div>
      </div>

      {/* Always-Dark Obsidian Sticky Main Navbar */}
      <header className="border-b border-white/10 bg-[#0B0F17]/95 text-white backdrop-blur-2xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-4 xl:gap-6">
            <Link
              href="/"
              className="group flex shrink-0 items-center"
              onClick={() => setMobileOpen(false)}
            >
              <Logo forceDark showBadge={false} />
            </Link>

            <nav className="hidden shrink-0 items-center gap-0.5 lg:flex xl:gap-1" aria-label="Primary navigation">
              {navLinks.map((link) => {
                const active =
                  link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={cn(
                      "inline-flex shrink-0 whitespace-nowrap items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[13px] font-medium transition-colors xl:px-3 xl:text-sm",
                      active
                        ? "bg-white/12 text-white"
                        : "text-slate-300 hover:bg-white/8 hover:text-white"
                    )}
                  >
                    {link.isGold && (
                      <Sparkles
                        className={cn(
                          "h-3.5 w-3.5",
                          isSelectMember ? "text-amber-300" : "text-amber-300/80"
                        )}
                      />
                    )}
                    <span>{link.label}</span>
                    {link.isGold && isSelectMember && (
                      <span className="rounded-full bg-amber-400/20 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-amber-300">
                        ON
                      </span>
                    )}
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Right Controls */}
          <div className="flex shrink-0 items-center gap-1.5 xl:gap-2">
            <button
              type="button"
              onClick={() => setCommandOpen(true)}
              className="hidden shrink-0 whitespace-nowrap items-center gap-2 rounded-lg border border-white/12 bg-white/5 px-2.5 py-1.5 text-xs text-slate-300 transition-colors hover:border-white/25 hover:text-white sm:inline-flex xl:px-3"
              aria-label="Open quick search"
            >
              <Search className="h-3.5 w-3.5" />
              <span className="hidden xl:inline">Search deals...</span>
              <kbd className="inline-flex items-center gap-0.5 rounded border border-white/12 bg-white/8 px-1.5 py-0.5 font-mono text-[10px] text-slate-300">
                <Command className="h-2.5 w-2.5" />K
              </kbd>
            </button>

            <button
              type="button"
              onClick={() => setCommandOpen(true)}
              aria-label="Search deals"
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/12 bg-white/5 text-slate-300 transition-colors hover:text-white sm:hidden"
            >
              <Search className="h-4 w-4" />
            </button>

            <Link
              href="/vault"
              className={cn(
                "hidden shrink-0 whitespace-nowrap items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors sm:inline-flex xl:px-3",
                pathname.startsWith("/vault")
                  ? "border-emerald-400/50 bg-white/12 text-white"
                  : "border-white/15 bg-white/5 text-slate-100 hover:border-white/30"
              )}
            >
              <Vault className="h-3.5 w-3.5 text-emerald-400" />
              <span>My Vault</span>
              <span className="rounded-full bg-emerald-500/20 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-emerald-300 tabular-nums">
                {activeLicensesCount}
              </span>
            </Link>

            {/* Auth Status Control */}
            {user ? (
              <div className="hidden shrink-0 whitespace-nowrap items-center gap-1 rounded-lg border border-white/12 bg-white/5 pl-2.5 pr-1 py-1 sm:inline-flex">
                <span className="max-w-[96px] truncate text-xs font-medium text-slate-100">
                  {user.name.split(" ")[0]}
                </span>
                <button
                  type="button"
                  onClick={() => void logout()}
                  aria-label="Sign out"
                  title="Sign out"
                  className="rounded p-1 text-slate-400 transition-colors hover:bg-white/10 hover:text-white"
                >
                  <LogOut className="h-3.5 w-3.5" />
                </button>
              </div>
            ) : (
              <Link
                href="/login"
                className="hidden shrink-0 whitespace-nowrap items-center gap-1.5 rounded-lg border border-white/12 bg-white/5 px-2.5 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-white/25 hover:text-white sm:inline-flex xl:px-3"
              >
                <User className="h-3.5 w-3.5" />
                <span>Sign In</span>
              </Link>
            )}

            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle color theme"
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/12 bg-white/5 text-slate-300 transition-colors hover:border-white/25 hover:text-white"
            >
              {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            <button
              type="button"
              onClick={() => setCartOpen(true)}
              aria-label="Open shopping bag"
              className="btn-violet-cta relative inline-flex h-9 shrink-0 whitespace-nowrap items-center gap-1.5 rounded-lg px-3.5 text-xs font-semibold transition-all"
            >
              <ShoppingBag className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Bag</span>
              <span className="inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-white/20 px-1 font-mono text-[10px] font-semibold text-white tabular-nums">
                {cartCount}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle mobile menu"
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/12 bg-white/5 text-white lg:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="border-t border-white/10 bg-[#0B0F17] px-4 py-4 lg:hidden">
            <div className="flex flex-col gap-1.5">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium",
                    pathname === link.href
                      ? "bg-white/12 text-white"
                      : "text-slate-300 hover:bg-white/8"
                  )}
                >
                  <span>{link.label}</span>
                  {link.isGold && isSelectMember && (
                    <span className="rounded-full bg-amber-400/20 px-2 py-0.5 font-mono text-[10px] font-semibold text-amber-300">
                      Active
                    </span>
                  )}
                </Link>
              ))}
              <Link
                href="/vault"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium text-white hover:bg-white/8"
              >
                <span className="inline-flex items-center gap-2">
                  <Vault className="h-4 w-4 text-emerald-400" />
                  My License Vault
                </span>
                <span className="font-mono text-xs text-emerald-400">
                  {activeLicensesCount} active
                </span>
              </Link>
              {user ? (
                <button
                  type="button"
                  onClick={() => {
                    void logout();
                    setMobileOpen(false);
                  }}
                  className="flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium text-slate-300 hover:bg-white/8"
                >
                  <span>Signed in as {user.name}</span>
                  <span className="text-xs text-rose-400">Sign Out</span>
                </button>
              ) : (
                <Link
                  href="/login"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium text-slate-200 hover:bg-white/8"
                >
                  <span>Sign In / Create Account</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              )}
            </div>
          </div>
        )}
      </header>
    </div>
  );
}
