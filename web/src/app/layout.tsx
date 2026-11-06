import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import { Header } from "@/components/v2/header";
import { Footer } from "@/components/v2/footer";
import { StartProjectProvider } from "@/components/v2/start-project";
import { themeScript } from "@/components/v2/theme-toggle";
import { ContactFab } from "@/components/layout/contact-fab";
import { absoluteUrl, organization, siteName, siteUrl } from "@/lib/site";
import "./globals.css";
import { WebsiteTracker } from "@/components/analytics/website-tracker";

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${siteUrl}#organization`,
  name: organization.name,
  alternateName: organization.alternateName,
  url: organization.url,
  logo: organization.logo,
  description: organization.description,
  email: organization.email,
  telephone: organization.telephone,
  areaServed: organization.areaServed,
  sameAs: organization.sameAs,
};

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
});

export const metadata: Metadata = {
  // Every relative URL in a page's metadata (canonicals, OG images) resolves
  // against this, so it has to be absolute and environment-aware.
  metadataBase: new URL(siteUrl),
  title: {
    default: "GACKS Consulting",
    // Pages that set a plain string title get the brand appended for free;
    // pages that already carry it (e.g. "Websites - GACKS Consulting") set
    // `title.absolute` or keep their own suffix.
    template: "%s - GACKS Consulting",
  },
  description:
    "GACKS Consulting builds websites, custom software and the tracking behind them for businesses in Mauritius, the UAE and across Africa.",
  icons: {
    icon: [{ url: "/GACKS%20Logo.svg", type: "image/svg+xml" }],
    shortcut: "/GACKS%20Logo.svg",
  },
  openGraph: {
    type: "website",
    siteName,
    locale: "en",
    // Fallback social-share image for any page that doesn't set its own.
    images: [{ url: absoluteUrl("/og-default.png"), width: 1050, height: 630 }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="dark"
      // The pre-paint theme script may change data-theme before hydration.
      suppressHydrationWarning
      className={`${geist.variable} ${geistMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="relative flex min-h-screen flex-col font-sans antialiased">
        <StartProjectProvider>
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-RTCHD8GD76"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-RTCHD8GD76');
          `}
        </Script>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <Header />
        <WebsiteTracker />
        <main id="main" className="flex-1">{children}</main>
        <Footer />
        {/* Old pages only: v2 pages have WhatsApp in the header and final CTA. */}
        <ContactFab />
        </StartProjectProvider>
      </body>
    </html>
  );
}
