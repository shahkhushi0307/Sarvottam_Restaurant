import { Fraunces, Mukta } from "next/font/google";
import data from "@/lib/data";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
  style: ["normal", "italic"]
});

const mukta = Mukta({
  subsets: ["latin", "devanagari"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-mukta",
  display: "swap",
  // 8 preloads would compete with the critical CSS/JS on slow connections.
  // The font still loads from CSS on first use, with a metric-matched fallback.
  preload: false
});

const siteUrl = data.seo.siteUrl || "https://example.com";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: data.seo.title.en,
  description: data.seo.description.en,
  applicationName: data.business.name,
  authors: [{ name: data.business.name }],
  keywords: [
    "pure veg restaurant in Hinjewadi Pune",
    "pure veg restaurant in Hinjawadi Pune",
    "Maharashtrian thali Hinjawadi",
    "Bhandara Restaurant",
    "veg restaurant Pune"
  ],
  alternates: {
    canonical: "/",
    languages: {
      "en-IN": "/",
      "mr-IN": "/"
    }
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    alternateLocale: ["mr_IN"],
    url: "/",
    siteName: data.business.name,
    title: data.seo.title.en,
    description: data.seo.description.en,
    images: [
      {
        url: "/images/og-image.png",
        width: 1200,
        height: 630,
        alt: `${data.business.name} — pure veg Maharashtrian thali in Hinjawadi, Pune`
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: data.seo.title.en,
    description: data.seo.description.en,
    images: ["/images/og-image.png"]
  },
  icons: {
    icon: [{ url: "/images/favicon.svg", type: "image/svg+xml" }],
    apple: [{ url: "/images/apple-touch-icon.png", sizes: "180x180" }]
  },
  robots: { index: true, follow: true }
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#070b08",
  colorScheme: "dark"
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${fraunces.variable} ${mukta.variable}`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Yatra+One&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <noscript
          dangerouslySetInnerHTML={{
            __html: "<style>.reveal{opacity:1;transform:none}</style>"
          }}
        />
        {children}
      </body>
    </html>
  );
}
