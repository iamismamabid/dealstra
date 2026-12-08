import type { Metadata } from "next";
import "@fontsource/plus-jakarta-sans/400.css";
import "@fontsource/plus-jakarta-sans/500.css";
import "@fontsource/plus-jakarta-sans/600.css";
import "@fontsource/plus-jakarta-sans/700.css";
import "@fontsource/instrument-serif/400.css";
import "@fontsource/instrument-serif/400-italic.css";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/500.css";
import "@fontsource/jetbrains-mono/600.css";
import "./globals.css";
import { StoreProvider } from "@/context/StoreContext";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CartDrawer } from "@/components/CartDrawer";
import { CommandPalette } from "@/components/CommandPalette";
import { CompareBar } from "@/components/CompareBar";
import { ToastContainer } from "@/components/ToastContainer";

export const metadata: Metadata = {
  metadataBase: new URL("https://dealstra.io"),
  title: {
    default: "Dealstra — Curated Lifetime Software, Audited & Escrow-Protected",
    template: "%s | Dealstra",
  },
  description:
    "The institutional lifetime SaaS exchange. Every product passes a 5-pillar technical & financial audit and is protected by segregated 60-day Escrow refunds.",
  alternates: {
    canonical: "/",
  },
  keywords: [
    "lifetime software deals",
    "SaaS lifetime deals",
    "AppSumo alternative",
    "audited SaaS deals",
    "Dealstra",
    "B2B software deals",
  ],
  openGraph: {
    title: "Dealstra — Audited Lifetime Software Exchange",
    description:
      "Flagship B2B software owned forever. Independently audited for runway, code uptime, and founder KYC.",
    type: "website",
    images: [
      {
        url: "/brand/logo-full-lockup.jpg",
        width: 1408,
        height: 792,
        alt: "Dealstra Audited Lifetime SaaS Exchange",
      },
    ],
  },
};

const themeInitScript = `
(function() {
  try {
    var t = localStorage.getItem('dealstra_theme');
    if (t === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  } catch (e) {
    document.documentElement.classList.remove('dark');
  }
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "Dealstra",
              url: "https://dealstra.io",
              logo: "https://dealstra.io/icon.svg",
              sameAs: [],
            }),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: "Dealstra",
              url: "https://dealstra.io",
            }),
          }}
        />
      </head>
      <body className="min-h-screen bg-canvas text-ink antialiased selection:bg-emerald-500/20 selection:text-ink">
        <StoreProvider>
          <Navbar />
          <main className="min-h-[calc(100vh-4rem)]">{children}</main>
          <Footer />
          <CartDrawer />
          <CommandPalette />
          <CompareBar />
          <ToastContainer />
        </StoreProvider>
      </body>
    </html>
  );
}
