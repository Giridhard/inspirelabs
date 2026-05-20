import type { Metadata, Viewport } from "next";
import { Nunito_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { AppProviders } from "@/providers/AppProviders";
import { Navbar } from "@/components/chrome/Navbar";
import { Footer } from "@/components/chrome/Footer";
import { Loader } from "@/components/chrome/Loader";
import { PageTransition } from "@/components/chrome/PageTransition";
import { buildMetadata } from "@/lib/seo";

// Nunito Sans — heading + body. ExtraBold (800) for display, Regular (400) for body.
const nunito = Nunito_Sans({
  subsets: ["latin"],
  weight: ["400", "600", "800"],
  variable: "--font-nunito",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = buildMetadata({
  title: "Inspirelabs",
  description:
    "AI-native parent company behind GrabOn, GrabCash, GrabShare, RankDrive, Alternatives.co, WriteGenius and the next cohort.",
  path: "/",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FAF7F2" },
    { media: "(prefers-color-scheme: dark)", color: "#0E1530" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${nunito.variable} ${jetbrains.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-canvas text-ink antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-[4px] focus:bg-ink focus:px-4 focus:py-2 focus:text-canvas"
        >
          Skip to main content
        </a>
        <AppProviders>
          <Loader />
          <Navbar />
          <main id="main" className="relative">
            <PageTransition>{children}</PageTransition>
          </main>
          <Footer />
        </AppProviders>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "Inspirelabs",
              legalName: "Inspirelabs Solutions Ltd.",
              url: "https://www.inspirelabs.in",
              foundingDate: "2013",
              description:
                "AI-native parent company powering 200M monthly users across seven operating brands.",
            }),
          }}
        />
      </body>
    </html>
  );
}
