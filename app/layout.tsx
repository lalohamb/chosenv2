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
  title: "Definitely-Chosen Ministries | Minister LaTonya Taylor",
  description:
    "Discover Definitely-Chosen Ministries with Minister LaTonya Taylor. A ministry of identity, restoration, and Kingdom activation, equipping believers to walk fully in their God-given purpose.",
  openGraph: {
    title: "Definitely-Chosen Ministries | Minister LaTonya Taylor",
    description:
      "A ministry of identity, restoration, and Kingdom activation, equipping believers to walk fully in their God-given purpose.",
    type: "website",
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
      </body>
    </html>
  );
}
