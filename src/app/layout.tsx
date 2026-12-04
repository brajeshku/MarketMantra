import type { Metadata } from "next";
import type { ReactNode } from "react";
import { publicAsset } from "@/lib/public-asset";
import { SITE_URL } from "@/lib/site-url";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Stock Market Courses in Ranchi | Market Mantra WealthOrbit",
    template: "%s | Market Mantra WealthOrbit",
  },
  description: "Learn stock market fundamentals with practical courses, structured training, and mentorship at Market Mantra WealthOrbit in Ranchi, Jharkhand.",
  applicationName: "Market Mantra WealthOrbit",
  metadataBase: new URL(SITE_URL),
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Market Mantra WealthOrbit",
    description: "Practical stock market courses, training, and mentorship in Ranchi, Jharkhand.",
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
  },
  icons: {
    icon: publicAsset("/favicon.svg"),
  },
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
