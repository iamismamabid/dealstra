import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/login", "/signup", "/vault", "/checkout/"],
      },
    ],
    sitemap: "https://dealstra.io/sitemap.xml",
  };
}
