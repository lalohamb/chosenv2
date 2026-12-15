import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/ui/SiteFooter";
import PageShell from "@/components/ui/PageShell";
import SectionHeading from "@/components/ui/SectionHeading";
import ShopClient from "@/components/shop/ShopClient";
import NewsletterSignup from "@/components/ui/NewsletterSignup";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Shop — Anointed Products",
  description:
    "Custom prayer-covered apparel, prayer shawls, anointed oil, books, and digital prayer downloads from Definitely-Chosen Ministries. Every product is prayed over.",
  alternates: { canonical: "/shop" },
  openGraph: { url: "/shop" },
};

export default function ShopPage() {
  return (
    <>
      <SiteHeader />
      <PageShell>
        <div className="max-w-[1400px] mx-auto px-6 lg:px-14 py-16">
          <SectionHeading
            eyebrow="Definitely-Chosen Ministries"
            title="The Shop"
            subtitle="Every product is custom-made, prayed over, and anointed before it reaches you. This is not just merchandise — it carries something."
          />
          <ShopClient />
        </div>
        <NewsletterSignup />
      </PageShell>
      <SiteFooter />
    </>
  );
}
