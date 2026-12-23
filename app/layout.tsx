import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Script from "next/script";
import type { ReactNode } from "react";
import { site } from "@/data/site";
import { Header } from "@/components/navigation/Header";
import { Footer } from "@/components/sections/Footer";
import { Shell } from "@/components/transitions/Shell";
import { Chrome } from "@/components/ui/Chrome";
import "./globals.css";

const archivo = localFont({
  src: "./fonts/archivo.woff2",
  variable: "--font-archivo",
  weight: "100 900",
  display: "swap",
  declarations: [{ prop: "font-stretch", value: "62% 125%" }],
});
const geist = localFont({ src: "./fonts/geist.woff2", variable: "--font-geist", weight: "100 900", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s | ${site.name}` },
  description: site.description,
  authors: [{ name: site.name, url: site.url }],
  openGraph: { type: "website", siteName: site.name, locale: "en_US", images: [{ url: "/og.png", width: 1200, height: 630, alt: "Adnan Nazir. I turn complex ideas into intelligent digital systems." }] },
  twitter: { card: "summary_large_image", images: ["/og.png"] },
};
export const viewport: Viewport = { themeColor: "#090a0d", colorScheme: "dark" };

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  url: site.url,
  email: `mailto:${site.email}`,
  sameAs: [site.linkedin, site.github],
  knowsAbout: ["Artificial intelligence", "Software engineering", "Web development", "Business automation", "Ecommerce"],
};

const gtm = process.env.NEXT_PUBLIC_GTM_ID;
const ga = process.env.NEXT_PUBLIC_GA_ID;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${archivo.variable} ${geist.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "(function(h){h.classList.add('js');try{if(sessionStorage.getItem('seen')||location.hash)h.classList.add('seen')}catch(e){}})(document.documentElement)" }} />
      </head>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <Shell>
          <Header />
          <div id="page">
            <main id="main" tabIndex={-1} className="outline-none">{children}</main>
            <Footer />
          </div>
          <Chrome />
        </Shell>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
        {gtm && <Script id="gtm" strategy="afterInteractive">{`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s);j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${gtm}');`}</Script>}
        {ga && !gtm && (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${ga}`} strategy="afterInteractive" />
            <Script id="ga4" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${ga}');`}</Script>
          </>
        )}
      </body>
    </html>
  );
}
