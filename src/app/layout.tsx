import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Script from "next/script";
import { Suspense } from "react";
import { ServiceWorkerRegistrar } from "@/components/ServiceWorkerRegistrar";
import ShareButton from "@/components/ShareButton";
import { AnalyticsRouteTracker } from "@/components/AnalyticsRouteTracker";
import "./globals.css";

const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID;

// Self-hosted (next/font/local) so the production build never depends on a
// build-time fetch to Google Fonts — a Google Fonts hiccup used to fail the
// Cloudflare build and block the deploy. These are Latin-subset variable
// woff2 files (wght axis preserved); font files live in ./fonts.
const mulish = localFont({
  src: "./fonts/Mulish.woff2",
  variable: "--font-mulish",
  weight: "400 800",
  style: "normal",
  display: "swap",
});

const inter = localFont({
  src: "./fonts/Inter.woff2",
  variable: "--font-inter",
  weight: "400 600",
  style: "normal",
  display: "swap",
});

const jetbrainsMono = localFont({
  src: "./fonts/JetBrainsMono.woff2",
  variable: "--font-jetbrains",
  weight: "400 500",
  style: "normal",
  display: "swap",
});

const HOME_DESCRIPTION =
  "Common Ground makes visible what Americans want from their government — the policies where supermajorities of Democrats and Republicans already agree.";

// Organization structured data (spec 2.7). Rendered as JSON-LD in <head> to help
// Google build the knowledge-panel / organization entry. `sameAs` is omitted
// until social profiles exist (Footer notes them as pending).
const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "NGO",
  name: "Common Ground",
  alternateName: "Common-Ground.US",
  url: "https://www.common-ground.us",
  logo: "https://www.common-ground.us/icons/icon-512.png",
  description: HOME_DESCRIPTION,
};

export const metadata: Metadata = {
  title: {
    default: "Common Ground | What Americans Want from Their Government",
    template: "%s | Common Ground",
  },
  description: HOME_DESCRIPTION,
  keywords: ["bipartisan", "policy", "public opinion", "polling", "common ground"],
  metadataBase: new URL("https://www.common-ground.us"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    siteName: "Common Ground",
    title: "Common Ground",
    description: HOME_DESCRIPTION,
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Common Ground",
    description: HOME_DESCRIPTION,
  },
  verification: {
    google: "CJM6tVCzBomQE60P5H6QkY_49AIZZK2A1Itua1clcbA",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#1a2a4a",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${mulish.variable} ${inter.variable} ${jetbrainsMono.variable} h-full`}
    >
      <head>
        <link rel="manifest" href="/manifest.webmanifest" />
        <link rel="apple-touch-icon" href="/icons/apple-touch-icon.png" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        {/* Internal-traffic filter (board t088): visiting any page with
            ?internal=1 sets a 1-year cg_internal cookie; ?internal=0 clears it.
            When the cookie is present we push internal:true into the dataLayer
            BEFORE GTM loads, so the GA4 tags' "Internal traffic" exception can
            block them and Keith's own visits aren't counted. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              '(function(){try{var q=location.search;if(/[?&]internal=1(?:&|$)/.test(q)){document.cookie="cg_internal=1;path=/;max-age=31536000;samesite=lax"}else if(/[?&]internal=0(?:&|$)/.test(q)){document.cookie="cg_internal=;path=/;max-age=0;samesite=lax"}if(/(?:^|; )cg_internal=1/.test(document.cookie)){window.dataLayer=window.dataLayer||[];window.dataLayer.push({internal:true})}}catch(e){}})();(function(){try{var p=new URLSearchParams(location.search);var ks=["utm_source","utm_medium","utm_campaign","utm_content","utm_term","src"];var f=new URLSearchParams();ks.forEach(function(k){var v=p.get(k);if(v)f.set(k,v)});if(f.toString()&&!/(?:^|; )cg_attr=/.test(document.cookie)){document.cookie="cg_attr="+encodeURIComponent(f.toString())+";path=/;max-age=7776000;samesite=lax"}}catch(e){}})();',
          }}
        />
        {GTM_ID && (
          <Script id="gtm-init" strategy="afterInteractive">
            {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');`}
          </Script>
        )}
      </head>
      <body className="min-h-full flex flex-col">
        {GTM_ID && (
          <noscript>
            <iframe
              src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
              height="0"
              width="0"
              style={{ display: "none", visibility: "hidden" }}
            />
          </noscript>
        )}
        <a href="#main-content" className="skip-to-content">
          Skip to content
        </a>
        <ServiceWorkerRegistrar />
        <Suspense fallback={null}>
          <AnalyticsRouteTracker />
        </Suspense>
        {children}
        <ShareButton />
      </body>
    </html>
  );
}
