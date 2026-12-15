import type { Metadata } from "next";
import SiteHeader from "@/components/layout/SiteHeader";
import HeroSection from "@/components/home/HeroSection";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import NewsletterSignup from "@/components/ui/NewsletterSignup";
import SiteFooter from "@/components/ui/SiteFooter";

export const metadata: Metadata = {
  title: "Definitely-Chosen Ministries | Minister LaTonya Taylor",
  description:
    "Definitely-Chosen Ministries with Minister LaTonya Taylor — prayer, anointed products, events, and Kingdom activation based in the Chicago area.",
  alternates: { canonical: "/" },
  openGraph: {
    url: "/",
    title: "Definitely-Chosen Ministries | Minister LaTonya Taylor",
    description: "Prayer, anointed products, events, and Kingdom activation based in the Chicago area.",
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Definitely-Chosen Ministries",
  alternateName: "Definitely Chosen LLC",
  url: "https://definitely-chosen.com",
  logo: "https://definitely-chosen.com/branding/logo.png",
  foundingDate: "2019",
  founder: { "@type": "Person", name: "LaTonya Taylor" },
  address: { "@type": "PostalAddress", addressLocality: "Chicago", addressRegion: "IL", addressCountry: "US" },
  contactPoint: { "@type": "ContactPoint", telephone: "+1-815-579-0015", contactType: "customer service" },
  sameAs: [
    "https://www.instagram.com/definitelychosen",
    "https://www.facebook.com/definitelychosen",
  ],
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Definitely-Chosen Ministries",
  url: "https://definitely-chosen.com",
};

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }} />
      <SiteHeader />
      <main id="main-content">
        <HeroSection />
        <TestimonialsSection />
        <NewsletterSignup />
      </main>
      <SiteFooter />
    </>
  );
}
