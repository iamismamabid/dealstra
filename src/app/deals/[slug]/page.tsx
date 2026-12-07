import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DealDetailClient } from "@/components/DealDetailClient";
import { DEALS, getDealBySlug } from "@/data/deals";

export function generateStaticParams() {
  return DEALS.map((deal) => ({ slug: deal.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const deal = getDealBySlug(slug);
  if (!deal) {
    return { title: "Deal Not Found" };
  }
  return {
    title: `${deal.name} — Audited Lifetime Deal (${deal.audit.overallScore}/100)`,
    description: deal.tagline,
  };
}

export default async function DealDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const deal = getDealBySlug(slug);

  if (!deal) {
    notFound();
  }

  return <DealDetailClient deal={deal} />;
}
