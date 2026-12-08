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
    alternates: {
      canonical: `/deals/${deal.slug}`,
    },
    openGraph: {
      title: `${deal.name} Lifetime Deal — Dealstra`,
      description: deal.tagline,
      images: [{ url: deal.coverImage, alt: deal.name }],
    },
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

  const prices = deal.tiers.map((t) => t.price);
  const lowPrice = Math.min(...prices);
  const highPrice = Math.max(...prices);

  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: `${deal.name} Lifetime Deal`,
    description: deal.description,
    image: `https://dealstra.io${deal.coverImage}`,
    brand: {
      "@type": "Brand",
      name: deal.name,
    },
    offers: {
      "@type": "AggregateOffer",
      priceCurrency: "USD",
      lowPrice,
      highPrice,
      offerCount: deal.tiers.length,
      availability:
        deal.remainingAllocation > 0
          ? "https://schema.org/InStock"
          : "https://schema.org/OutOfStock",
      url: `https://dealstra.io/deals/${deal.slug}`,
    },
    ...(deal.reviews.length > 0
      ? {
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: (
              deal.reviews.reduce((sum, r) => sum + r.rating, 0) / deal.reviews.length
            ).toFixed(1),
            reviewCount: deal.reviews.length,
          },
        }
      : {}),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
      />
      <DealDetailClient deal={deal} />
    </>
  );
}
