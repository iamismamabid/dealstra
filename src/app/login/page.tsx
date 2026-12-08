"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Lock, ShieldCheck } from "lucide-react";
import { useStore } from "@/context/StoreContext";

export default function LoginPage() {
  const router = useRouter();
  const { refreshAuth, pushToast } = useStore();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        setError(data.error || "Unable to sign in.");
        return;
      }

      await refreshAuth();
      pushToast("Welcome back to Dealstra", "Your Buyer License Vault is synced.", "emerald");
      router.push("/vault");
    } catch {
      setError("Network error while signing in.");
    } finally {
      setSubmitting(false);
    }
  };

  const fillDemo = () => {
    setEmail("demo@dealstra.io");
    setPassword("Dealstra2026!");
  };

  return (
    <div className="bg-cinema-glow flex min-h-[calc(100vh-8rem)] items-center justify-center px-4 py-14">
      <div className="glass-panel w-full max-w-md overflow-hidden rounded-3xl">
        <div className="border-b border-white/10 bg-[#0B0F17] px-6 py-5 text-white">
          <div className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold tracking-wider text-emerald-400 uppercase">
            <ShieldCheck className="h-3.5 w-3.5" />
            Buyer &amp; Founder Vault Access
          </div>
          <h1 className="mt-1.5 font-serif text-3xl tracking-tight">Sign in to Dealstra</h1>
          <p className="mt-1 text-xs text-slate-300">
            Access your minted license keys, Escrow protections, and Select perks.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 p-6">
          {error && (
            <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-3.5 py-2.5 text-xs font-medium text-rose-600 dark:text-rose-300">
              {error}
            </div>
          )}

          <div>
            <label htmlFor="login-email" className="block text-xs font-medium text-ink">
              Work Email
            </label>
            <input
              id="login-email"
              name="email"
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@company.com"
              className="mt-1.5 w-full rounded-xl border border-border-hairline bg-subtle px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted focus:border-ink focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="login-password" className="block text-xs font-medium text-ink">
              Password
            </label>
            <input
              id="login-password"
              name="password"
              type="password"
              autoComplete="current-password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              className="mt-1.5 w-full rounded-xl border border-border-hairline bg-subtle px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted focus:border-ink focus:outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="btn-orange-cta flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition-all disabled:opacity-60"
          >
            <Lock className="h-3.5 w-3.5" />
            <span>{submitting ? "Authenticating..." : "Sign In to Vault"}</span>
          </button>

          <div className="rounded-xl border border-border-hairline bg-subtle p-3 text-xs">
            <div className="flex items-center justify-between gap-2">
              <div>
                <div className="font-semibold text-ink">Instant Demo Buyer Account</div>
                <div className="font-mono text-[11px] text-ink-muted">
                  demo@dealstra.io / Dealstra2026!
                </div>
              </div>
              <button
                type="button"
                onClick={fillDemo}
                className="pill-indigo rounded-lg px-2.5 py-1 font-mono text-[10px] font-semibold"
              >
                Fill Demo
              </button>
            </div>
          </div>

          <div className="border-t border-border-hairline pt-4 text-center text-xs text-ink-muted">
            New to Dealstra?{" "}
            <Link
              href="/signup"
              className="inline-flex items-center gap-1 font-semibold text-[#4338CA] hover:underline dark:text-indigo-300"
            >
              <span>Create a free buyer account</span>
              <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}
