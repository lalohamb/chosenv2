import type { Metadata } from "next";
import { Montserrat, Cormorant_Garamond, Great_Vibes } from "next/font/google";
import "./globals.css";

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
        {/* Fixed Give tab on right edge */}
        <a
          href="/donate"
          aria-label="Give / Donate"
          className="fixed right-0 top-1/2 z-40 flex flex-col items-center justify-center gap-0 transition-all duration-300 hover:pr-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5D58D]"
          style={{
            transform: "translateY(-50%)",
            background: "linear-gradient(180deg, #8B5E1A 0%, #C58A32 40%, #F5D58D 70%, #C58A32 100%)",
            color: "#1a0e00",
            fontFamily: "var(--font-montserrat)",
            fontSize: "0.62rem",
            fontWeight: 700,
            letterSpacing: "0.15em",
            padding: "1.2rem 0.55rem",
            borderRadius: "6px 0 0 6px",
            boxShadow: "-3px 0 20px rgba(197,138,50,0.35)",
            lineHeight: 1,
          }}
        >
          {["G","I","V","E"].map((letter, i) => (
            <span key={i} style={{ display: "block" }}>{letter}</span>
          ))}
        </a>
      </body>
    </html>
  );
}
