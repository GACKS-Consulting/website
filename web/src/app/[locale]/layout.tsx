import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { Header } from "@/components/v2/header";
import { Footer } from "@/components/v2/footer";
import { themeScript } from "@/components/v2/theme-toggle";
import { routing } from "@/i18n/routing";
import { pick } from "@/lib/i18n";
import { absoluteUrl, organization, siteName, siteUrl } from "@/lib/site";
import "../globals.css";
import { WebsiteTracker } from "@/components/analytics/website-tracker";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
});

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return {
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
    description: pick(
      locale,
      "GACKS Consulting builds websites, custom software and the tracking behind them for businesses in Mauritius, the UAE and across Africa.",
      "GACKS Consulting crée des sites web, des logiciels sur mesure et le suivi qui va avec, pour les entreprises à Maurice, aux Émirats arabes unis et en Afrique.",
    ),
    icons: {
      icon: [{ url: "/GACKS%20Logo.svg", type: "image/svg+xml" }],
      shortcut: "/GACKS%20Logo.svg",
    },
    openGraph: {
      type: "website",
      siteName,
      locale: pick(locale, "en", "fr"),
      // Fallback social-share image for any page that doesn't set its own.
      images: [{ url: absoluteUrl("/og-default.png"), width: 1050, height: 630 }],
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${siteUrl}#organization`,
    name: organization.name,
    alternateName: organization.alternateName,
    url: organization.url,
    logo: organization.logo,
    description: pick(
      locale,
      organization.description,
      "GACKS est une entreprise technologique basée à Maurice : sites web, logiciels sur mesure, applications mobiles, automatisations et solutions numériques pour les entreprises.",
    ),
    email: organization.email,
    telephone: organization.telephone,
    areaServed: organization.areaServed,
    sameAs: organization.sameAs,
  };

  return (
    <html
      lang={locale}
      data-theme="dark"
      // The pre-paint theme script may change data-theme before hydration.
      suppressHydrationWarning
      className={`${geist.variable} ${geistMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="relative flex min-h-screen flex-col font-sans antialiased">
        <NextIntlClientProvider>
          <Script src="https://www.googletagmanager.com/gtag/js?id=G-RTCHD8GD76" strategy="afterInteractive" />
          <Script id="google-analytics" strategy="afterInteractive">
            {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-RTCHD8GD76');
          `}
          </Script>
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }} />
          <Header />
          <WebsiteTracker />
          <main id="main" className="flex-1">
            {children}
          </main>
          <Footer />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
