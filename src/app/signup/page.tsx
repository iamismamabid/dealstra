"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, CheckCircle2, ShieldCheck } from "lucide-react";
import { useStore } from "@/context/StoreContext";

export default function SignupPage() {
  const router = useRouter();
  const { refreshAuth, pushToast } = useStore();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });

      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        setError(data.error || "Unable to create account.");
        return;
      }

      await refreshAuth();
      pushToast(
        "Dealstra Vault Created",
        "All lifetime keys you purchase are secured in your Escrow Vault.",
        "emerald"
      );
      router.push("/vault");
    } catch {
      setError("Network error while creating account.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-cinema-glow flex min-h-[calc(100vh-8rem)] items-center justify-center px-4 py-14">
      <div className="glass-panel w-full max-w-md overflow-hidden rounded-3xl">
        <div className="border-b border-white/10 bg-[#0B0F17] px-6 py-5 text-white">
          <div className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold tracking-wider text-emerald-400 uppercase">
            <ShieldCheck className="h-3.5 w-3.5" />
            Create Your Escrow Vault
          </div>
          <h1 className="mt-1.5 font-serif text-3xl tracking-tight">Join Dealstra</h1>
          <p className="mt-1 text-xs text-slate-300">
            Free lifetime license storage, 1-click Escrow refunds, and Q&amp;A privileges.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 p-6">
          {error && (
            <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-3.5 py-2.5 text-xs font-medium text-rose-600 dark:text-rose-300">
              {error}
            </div>
          )}

          <div>
            <label htmlFor="signup-name" className="block text-xs font-medium text-ink">
              Full Name
            </label>
            <input
              id="signup-name"
              name="name"
              type="text"
              autoComplete="name"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Jordan Lee"
              className="mt-1.5 w-full rounded-xl border border-border-hairline bg-subtle px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted focus:border-ink focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="signup-email" className="block text-xs font-medium text-ink">
              Work Email
            </label>
            <input
              id="signup-email"
              name="email"
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="jordan@studio.io"
              className="mt-1.5 w-full rounded-xl border border-border-hairline bg-subtle px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted focus:border-ink focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="signup-password" className="block text-xs font-medium text-ink">
              Password (min 6 characters)
            </label>
            <input
              id="signup-password"
              name="password"
              type="password"
              autoComplete="new-password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Create a secure password"
              className="mt-1.5 w-full rounded-xl border border-border-hairline bg-subtle px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted focus:border-ink focus:outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="btn-orange-cta flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition-all disabled:opacity-60"
          >
            <CheckCircle2 className="h-4 w-4" />
            <span>{submitting ? "Creating Vault..." : "Create Free Account"}</span>
          </button>

          <div className="border-t border-border-hairline pt-4 text-center text-xs text-ink-muted">
            Already have a Vault?{" "}
            <Link
              href="/login"
              className="inline-flex items-center gap-1 font-semibold text-[#4338CA] hover:underline dark:text-indigo-300"
            >
              <span>Sign in</span>
              <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}
