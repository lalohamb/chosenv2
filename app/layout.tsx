import type { Metadata } from "next";
import { Montserrat, Cormorant_Garamond, Great_Vibes } from "next/font/google";
import "./globals.css";
import GiveTab from "@/components/ui/GiveTab";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const greatVibes = Great_Vibes({
  variable: "--font-great-vibes",
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://definitely-chosen.com"),
  title: {
    default: "Definitely-Chosen Ministries | Minister LaTonya Taylor",
    template: "%s | Definitely-Chosen Ministries",
  },
  description:
    "Definitely-Chosen Ministries with Minister LaTonya Taylor — a ministry of identity, restoration, and Kingdom activation, equipping believers to walk fully in their God-given purpose.",
  keywords: ["Definitely Chosen Ministries", "Minister LaTonya Taylor", "Christian ministry", "prayer shawl", "anointed products", "Chicago ministry", "Kingdom activation"],
  authors: [{ name: "Minister LaTonya Taylor" }],
  creator: "Definitely-Chosen Ministries LLC",
  openGraph: {
    siteName: "Definitely-Chosen Ministries",
    title: "Definitely-Chosen Ministries | Minister LaTonya Taylor",
    description:
      "A ministry of identity, restoration, and Kingdom activation, equipping believers to walk fully in their God-given purpose.",
    type: "website",
    locale: "en_US",
    url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://definitely-chosen.com",
  },
  twitter: {
    card: "summary_large_image",
    title: "Definitely-Chosen Ministries | Minister LaTonya Taylor",
    description: "A ministry of identity, restoration, and Kingdom activation.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${montserrat.variable} ${cormorant.variable} ${greatVibes.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#08080B] text-[#F5F4F3] overflow-x-hidden">
        {children}
        <GiveTab />
      </body>
    </html>
  );
}
