import type { Metadata, Viewport } from "next";
import {
  Cormorant_Garamond,
  Hind_Siliguri,
  Inter,
  Noto_Serif_Bengali,
} from "next/font/google";
import { SITE_CONFIG } from "@/config/site-config";
import { LanguageProvider } from "@/context/LanguageContext";
import { WeddingMotionProvider } from "@/components/animation/MotionWrapper";
import "./globals.css";

const hindSiliguri = Hind_Siliguri({
  weight: ["400", "500", "600", "700"],
  subsets: ["bengali", "latin"],
  display: "swap",
  variable: "--font-hind-siliguri",
});

const notoSerifBengali = Noto_Serif_Bengali({
  weight: ["400", "500", "600", "700"],
  subsets: ["bengali", "latin"],
  display: "swap",
  variable: "--font-noto-serif-bengali",
});

const cormorantGaramond = Cormorant_Garamond({
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-cormorant-garamond",
});

const inter = Inter({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const combinedDescription = `${SITE_CONFIG.seo.description.bn} ${SITE_CONFIG.seo.description.en}`;

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://promita-souvik-wedding.vercel.app"
  ),
  title: {
    default: SITE_CONFIG.seo.title,
    template: `%s | ${SITE_CONFIG.seo.shortTitle}`,
  },
  description: combinedDescription,
  applicationName: SITE_CONFIG.seo.title,
  keywords: [
    "Promita Ghosh",
    "Souvik Chowdhuri",
    "Bengali Wedding Invitation",
    "প্রমিতা ঘোষ",
    "সৌভিক চৌধুরী",
    "শুভ বিবাহ",
    "25 January 2027",
  ],
  openGraph: {
    title: SITE_CONFIG.seo.title,
    description: combinedDescription,
    type: "website",
    locale: "bn_IN",
    alternateLocale: ["en_IN"],
    siteName: SITE_CONFIG.seo.title,
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_CONFIG.seo.title,
    description: combinedDescription,
  },
  robots: {
    index: false,
    follow: false,
  },
};

export const viewport: Viewport = {
  themeColor: SITE_CONFIG.seo.themeColor,
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang={SITE_CONFIG.i18n.defaultLanguage}
      className={`${hindSiliguri.variable} ${notoSerifBengali.variable} ${cormorantGaramond.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-ivory text-dark-brown flex flex-col">
        <LanguageProvider>
          <WeddingMotionProvider>{children}</WeddingMotionProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
