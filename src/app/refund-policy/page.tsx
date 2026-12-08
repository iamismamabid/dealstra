import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ShieldCheck, Umbrella } from "lucide-react";

export const metadata: Metadata = {
  title: "60-Day Escrow & Refund Policy — Dealstra",
  description:
    "Dealstra's 60-day automated Escrow refund guarantee (90 days for Select members), self-service Vault refunds, and 12-month No-Abandonware Pledge.",
};

const SECTIONS = [
  {
    title: "1. Standard 60-Day Escrow Money-Back Guarantee",
    body: [
      "Every standard software lifetime deal purchased on Dealstra is protected by a 60-day money-back guarantee starting from the date of purchase. Dealstra Select Pass members receive an extended 90-day refund window.",
      "Unless a product page explicitly states a shorter window prior to checkout (for example, 30 days on compute-intensive AI token deals), the full 60-day protection applies automatically.",
    ],
  },
  {
    title: "2. Activating Your License Does Not Void Your Refund",
    body: [
      "Unlike traditional software vendors that disallow refunds once a license key is viewed or redeemed, Dealstra allows you to activate your key and stress-test the software in real workflows during your guarantee window. If the tool does not fit your stack, you remain eligible for a full 100% refund.",
    ],
  },
  {
    title: "3. How to Request a 1-Click Escrow Refund",
    body: [
      "You can trigger a refund directly from your Buyer License Vault (/vault) by selecting \"1-Click Escrow Refund\" on any active license within its guarantee window, or by emailing support@dealstra.io with your order email and license key.",
      "Once initiated, your license key is deactivated and funds are returned to your original payment method. Depending on your card issuer or bank, settlement typically completes within 5 to 10 business days.",
    ],
  },
  {
    title: "4. 12-Month No-Abandonware Replacement Pledge",
    body: [
      "If a Dealstra-audited product permanently shuts down or discontinues core API access within 12 months of your purchase date (after your 60-day cash refund window has closed), Dealstra issues a 100% Vault Replacement Credit equal to your original purchase price, redeemable toward any active tool in our catalog.",
    ],
  },
  {
    title: "5. Statutory Consumer Rights & Payment Processor Alignment",
    body: [
      "Nothing in this policy limits your mandatory statutory cancellation or withdrawal rights (such as the 14-day EU/UK consumer withdrawal period where applicable). Where Paddle acts as Merchant of Record, refunds are processed in full compliance with Paddle's Buyer Terms and global refund framework.",
    ],
  },
  {
    title: "6. Fair Use & Anti-Abuse Policy",
    body: [
      "Our automated Escrow Vault is built for genuine product evaluation. Dealstra reserves the right to place accounts exhibiting repeated bulk-purchase-and-refund patterns or automated key scraping under manual support review or restrict future refund automation.",
    ],
  },
];

export default function RefundPolicyPage() {
  return (
    <div className="bg-cinema-glow py-14 sm:py-18">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="glass-panel overflow-hidden rounded-3xl">
          <div className="border-b border-white/10 bg-[#0B0F17] px-6 py-8 text-white sm:px-10">
            <div className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-400">
              <Umbrella className="h-3.5 w-3.5" />
              Buyer Capital Protection · Segregated Escrow
            </div>
            <h1 className="mt-2 font-serif text-3xl tracking-tight sm:text-4xl">
              60-Day Escrow &amp; Refund Policy
            </h1>
            <p className="mt-2 text-xs text-slate-300">
              Last Updated: December 8, 2026 · Operated by Dealstra Inc. (support@dealstra.io)
            </p>
          </div>

          <div className="space-y-8 p-6 sm:p-10">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              {[
                { label: "Standard Guarantee", value: "60 Days" },
                { label: "Select Member Window", value: "90 Days" },
                { label: "Abandonware Pledge", value: "12 Months" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-border-hairline bg-subtle p-4"
                >
                  <div className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    <span>{stat.label}</span>
                  </div>
                  <div className="mt-1 font-mono text-2xl font-semibold text-ink">{stat.value}</div>
                </div>
              ))}
            </div>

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
                <span>Need help with a refund? Email support@dealstra.io</span>
              </div>
              <div className="flex items-center gap-4">
                <Link
                  href="/terms"
                  className="font-medium text-[#4338CA] hover:underline dark:text-indigo-300"
                >
                  Terms of Service
                </Link>
                <Link
                  href="/vault"
                  className="inline-flex items-center gap-1 font-medium text-[#4338CA] hover:underline dark:text-indigo-300"
                >
                  <span>Open Buyer Vault</span>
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
