import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://ashishlalwani.com"),
  title: "Ashish Lalwani · Dubai Real Estate",
  description:
    "Ashish Lalwani, Dubai real estate advisor at Vibgyor Real Estate. Residential, commercial and investment property. Always the right investment.",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    title: "Ashish Lalwani · Dubai Real Estate",
    description: "Residential, commercial and investment property in Dubai. Always the right investment.",
    type: "website",
    url: "https://ashishlalwani.com",
  },
  alternates: {
    canonical: "https://ashishlalwani.com",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "RealEstateAgent",
  "name": "Ashish Lalwani",
  "jobTitle": "General Manager & Real Estate Consultant",
  "worksFor": {
    "@type": "Organization",
    "name": "Vibgyor Real Estate LLC",
  },
  "url": "https://ashishlalwani.com",
  "image": "https://ashishlalwani.com/assets/ashish.webp",
  "telephone": "+971504361285",
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "Dubai",
    "addressCountry": "AE",
  },
};

/** Browser back/forward restores scroll itself; flag it so the smooth-scroll CSS doesn't animate the restore from the top. Capture phase so it runs before Next re-renders. */
const historyNavScript = `addEventListener("popstate",function(){var r=document.documentElement;r.setAttribute("data-history-nav","");setTimeout(function(){r.removeAttribute("data-history-nav")},1000)},true)`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${cormorant.variable} ${manrope.variable}`} suppressHydrationWarning>
      <head>
        <meta name="google-site-verification" content="FJUl4Clq0fpb79UYj38LAZ9_qaB--TBb2UaPny-DFMc" />
        <meta name="darkreader-lock" content="" />
        <meta name="color-scheme" content="dark" />
        <meta name="theme-color" content="#0B0B0C" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <script dangerouslySetInnerHTML={{ __html: historyNavScript }} />
      </head>
      <body suppressHydrationWarning>
        {children}
        <Script id="gtm-init" strategy="lazyOnload">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','G-VWWC4ZMB3R');`}</Script>
        <Script src="https://www.googletagmanager.com/gtm.js?id=GTM-WZ4P8BBZ" strategy="lazyOnload" />
      </body>
    </html>
  );
}
