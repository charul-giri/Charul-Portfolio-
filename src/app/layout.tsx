import type { Metadata, Viewport } from "next";
import { DM_Mono, Instrument_Serif, Manrope } from "next/font/google";
import { MotionConfig } from "framer-motion";
import { siteContent, isRealUrl } from "@/data/content";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-manrope",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const dmMono = DM_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-dm-mono",
  display: "swap",
});

const metadataBase = isRealUrl(siteContent.siteUrl)
  ? new URL(siteContent.siteUrl)
  : new URL("http://localhost:3000");

export const metadata: Metadata = {
  metadataBase,
  title: `${siteContent.profile.name} — ${siteContent.profile.title}`,
  description: siteContent.profile.heroIntro,
  keywords: [
    "Charul Giri",
    "AI Engineer",
    "Machine Learning Engineer",
    "Data Science Graduate",
    "Python",
    "Computer Vision",
    "MBM University Jodhpur",
  ],
  authors: [{ name: siteContent.profile.name }],
  openGraph: {
    type: "website",
    locale: "en_IN",
    title: `${siteContent.profile.name} — ${siteContent.profile.title}`,
    description: siteContent.profile.heroIntro,
    siteName: `${siteContent.profile.name} Portfolio`,
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteContent.profile.name} — ${siteContent.profile.title}`,
    description: siteContent.profile.heroIntro,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#f6f2eb",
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
      lang="en"
      className={`${manrope.variable} ${instrumentSerif.variable} ${dmMono.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-[var(--bg)] text-[var(--text)] font-sans antialiased">
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <MotionConfig reducedMotion="user">{children}</MotionConfig>
      </body>
    </html>
  );
}
