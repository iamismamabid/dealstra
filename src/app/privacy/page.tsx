import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Lock, ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "Privacy Policy — Dealstra",
  description:
    "How Dealstra Inc. collects, protects, and processes account, license vault, and checkout data under GDPR and CCPA standards.",
};

const SECTIONS = [
  {
    title: "1. Who We Are",
    body: [
      "Dealstra Inc. (\"Dealstra\", \"we\", \"our\") operates the curated lifetime software marketplace at https://dealstra.io. This Privacy Policy explains how we collect, use, store, and protect personal information when you visit our site, create a Buyer License Vault account, purchase a software license, or submit a founder audit application.",
    ],
  },
  {
    title: "2. Information We Collect",
    body: [
      "Account & Profile Information: When you register at /signup, we collect your name, work email address, and a securely salted bcrypt password hash. We never store plaintext passwords.",
      "Order & Vault Records: When you purchase a lifetime license or request an escrow refund, we record the deal tier, minted license key, purchase timestamp, refund status, and payment session reference.",
      "Founder Application Data: When you apply on /partners, we collect your product name, website URL, MRR tier, proposed pricing, and founder contact details.",
      "Essential Cookies & Sessions: We set an HTTP-only signed JWT session cookie (dealstra_session) solely to authenticate your account and keep your Buyer Vault synced, plus local storage preferences for your color theme.",
    ],
  },
  {
    title: "3. How We Use Your Information",
    body: [
      "We process your data strictly to authenticate your account, deliver minted software license keys, enforce 60-day Escrow refunds, review partner audit applications, prevent payment or refund fraud, and send transactional order receipts or optional Tuesday cohort dispatches if you subscribe.",
      "We do not sell, rent, or trade your personal data to data brokers or third-party advertisers.",
    ],
  },
  {
    title: "4. Subprocessors & Infrastructure",
    body: [
      "To operate Dealstra reliably, we rely on vetted infrastructure and compliance providers:",
      "• Vercel — Global application hosting and edge delivery.",
      "• Neon (Lakebase Postgres) — Encrypted cloud PostgreSQL storage for user accounts, Vault licenses, Q&A, and partner applications.",
      "• Stripe / Paddle — PCI-compliant payment processing, fraud screening, and (where Paddle acts as Merchant of Record) global tax and invoice compliance. Raw credit card numbers never touch Dealstra servers.",
    ],
  },
  {
    title: "5. Security & Data Retention",
    body: [
      "All traffic is encrypted over HTTPS/TLS. Passwords are hashed with bcrypt, and authentication tokens are signed with HS256 JWTs stored in HTTP-only cookies. We retain account and transaction records for as long as your Vault remains active or as required for tax, accounting, and Escrow dispute compliance.",
    ],
  },
  {
    title: "6. Your GDPR & CCPA Rights",
    body: [
      "Depending on your jurisdiction (including the EEA, UK, and California), you have the right to request access to your personal data, export a copy of your records, correct inaccurate details, or request permanent deletion of your account.",
      "To exercise any privacy right, email support@dealstra.io from your registered address. We respond to verified requests within 30 days.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <div className="bg-cinema-glow py-14 sm:py-18">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="glass-panel overflow-hidden rounded-3xl">
          <div className="border-b border-white/10 bg-[#0B0F17] px-6 py-8 text-white sm:px-10">
            <div className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-400">
              <Lock className="h-3.5 w-3.5" />
              Data Protection · GDPR &amp; CCPA Aligned
            </div>
            <h1 className="mt-2 font-serif text-3xl tracking-tight sm:text-4xl">
              Privacy Policy
            </h1>
            <p className="mt-2 text-xs text-slate-300">
              Last Updated: December 8, 2026 · Controller: Dealstra Inc. (support@dealstra.io)
            </p>
          </div>

          <div className="space-y-8 p-6 sm:p-10">
            {SECTIONS.map((section) => (
              <section key={section.title} className="space-y-2.5">
                <h2 className="text-lg font-semibold tracking-tight text-ink">{section.title}</h2>
                {section.body.map((para, i) => (
                  <p key={i} className="text-sm leading-relaxed text-ink-muted">
                    {para}
                  </p>
                ))}
              </section>
            ))}

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border-hairline pt-6 text-xs">
              <div className="inline-flex items-center gap-2 text-ink-muted">
                <ShieldCheck className="h-4 w-4 text-emerald-500" />
                <span>Privacy requests: support@dealstra.io</span>
              </div>
              <div className="flex items-center gap-4">
                <Link
                  href="/terms"
                  className="font-medium text-[#4338CA] hover:underline dark:text-indigo-300"
                >
                  Terms of Service
                </Link>
                <Link
                  href="/refund-policy"
                  className="inline-flex items-center gap-1 font-medium text-[#4338CA] hover:underline dark:text-indigo-300"
                >
                  <span>60-Day Refund Policy</span>
                  <ArrowRight className="h-3 w-3" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
