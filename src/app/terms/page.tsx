import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, FileText, ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "Terms of Service — Dealstra",
  description:
    "Dealstra Terms of Service governing curated lifetime software licenses, third-party SaaS partners, payments, and escrow protections.",
};

const SECTIONS = [
  {
    title: "1. Agreement & Eligibility",
    body: [
      "These Terms of Service (\"Terms\") govern your access to and use of Dealstra (https://dealstra.io), operated by Dealstra Inc. (\"Dealstra\", \"we\", \"us\", or \"our\"). By creating an account, browsing curated deals, submitting a founder application, or purchasing a software license, you agree to be bound by these Terms.",
      "You must be at least 18 years old and legally capable of entering into a binding contract to purchase licenses or list products on Dealstra.",
    ],
  },
  {
    title: "2. Marketplace Role & Third-Party SaaS Partners",
    body: [
      "Dealstra operates a curated lifetime software marketplace. Every listed product undergoes our 5-pillar technical, uptime, financial runway, and founder KYC review prior to launch. However, the underlying software applications are built, hosted, maintained, and supported by independent third-party software vendors (\"Partners\").",
      "Dealstra facilitates discovery, checkout, license issuance, and segregated Escrow refund protection, while the Partner remains responsible for software functionality, uptime SLAs, and customer product support.",
    ],
  },
  {
    title: "3. Definition of \"Lifetime Deal\" & Plan Scope",
    body: [
      "A \"Lifetime Deal\" entitles you to ongoing access to the specified software tier for the operational lifetime of that software product — not the personal lifetime of the buyer or an indefinite guarantee if a Partner permanently ceases operations.",
      "Your license includes only the usage limits, seats, and features explicitly documented in the Deal Terms and Tier Specification table at the time of purchase. Informal comments, community Q&A replies, or future roadmap ideas do not create binding contractual obligations.",
    ],
  },
  {
    title: "4. Payments, Taxes & Merchant of Record",
    body: [
      "All prices are listed in USD unless stated otherwise. Checkout and payment processing are handled through our authorized payment partners (Stripe or Paddle, acting as Merchant of Record where applicable). Where Paddle acts as Merchant of Record, Paddle processes the transaction, issues tax-compliant invoices, and collects applicable VAT, GST, or sales taxes.",
    ],
  },
  {
    title: "5. License Keys, Permitted Use & Restrictions",
    body: [
      "Upon completed checkout, Dealstra mints a unique license key into your Buyer License Vault (/vault). Licenses are granted strictly for your internal business or personal use in accordance with the Partner's Acceptable Use Policy.",
      "You may not resell, auction, publicly share, rent, or transfer Dealstra license keys outside authorized team seats, nor attempt to bypass tier caps or abuse refund protections.",
    ],
  },
  {
    title: "6. Refunds & 12-Month No-Abandonware Pledge",
    body: [
      "Eligible purchases are protected by our 60-Day Escrow Refund Guarantee (90 days for Dealstra Select members), unless a deal listing explicitly specifies an alternative window (such as 30 days for high-usage AI compute tools). Full rules are detailed in our Refund Policy (/refund-policy).",
      "If a vetted Partner shuts down within 12 months of your purchase after the refund window has closed, Dealstra provides a 100% Vault Replacement Credit usable toward any active catalog deal.",
    ],
  },
  {
    title: "7. Partner Applications & Founder Terms",
    body: [
      "SaaS founders applying through /partners agree to provide accurate company, MRR, uptime, and identity KYC details. Approved Partners receive the stated revenue split (75% Founder / 25% Dealstra unless agreed otherwise in writing) with zero upfront listing fees. To fund buyer escrow protection, Partner payouts are settled after the applicable 60-day refund window matures.",
    ],
  },
  {
    title: "8. Intellectual Property, Disclaimers & Liability Cap",
    body: [
      "The Dealstra brand, website, audit dossiers, and platform code remain the exclusive property of Dealstra Inc. Partner trademarks and software remain the property of their respective owners.",
      "To the maximum extent permitted by law, Dealstra provides the marketplace \"as is\" and will not be liable for indirect, incidental, or consequential damages. Dealstra's aggregate liability arising from any purchase will not exceed the total fees you paid to Dealstra for that specific license during the 12 months preceding the claim.",
    ],
  },
  {
    title: "9. Contact & Legal Notices",
    body: [
      "For legal notices, compliance inquiries, or support, contact Dealstra Inc. at support@dealstra.io (or partners@dealstra.io for vendor inquiries).",
    ],
  },
];

export default function TermsPage() {
  return (
    <div className="bg-cinema-glow py-14 sm:py-18">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="glass-panel overflow-hidden rounded-3xl">
          <div className="border-b border-white/10 bg-[#0B0F17] px-6 py-8 text-white sm:px-10">
            <div className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-400">
              <FileText className="h-3.5 w-3.5" />
              Legal Governance · Dealstra Inc.
            </div>
            <h1 className="mt-2 font-serif text-3xl tracking-tight sm:text-4xl">
              Terms of Service
            </h1>
            <p className="mt-2 text-xs text-slate-300">
              Last Updated: December 8, 2026 · Applies to https://dealstra.io and all Dealstra Vault
              transactions.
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
                <span>Questions? Email support@dealstra.io</span>
              </div>
              <div className="flex items-center gap-4">
                <Link
                  href="/privacy"
                  className="font-medium text-[#4338CA] hover:underline dark:text-indigo-300"
                >
                  Privacy Policy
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
