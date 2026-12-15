import type { Metadata } from "next";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/ui/SiteFooter";
import PageShell from "@/components/ui/PageShell";
import SectionHeading from "@/components/ui/SectionHeading";
import NewsletterSignup from "@/components/ui/NewsletterSignup";

export const metadata: Metadata = {
  title: "Teaching",
  description: "Biblical teaching on identity, purpose, and Kingdom activation from Minister LaTonya Taylor. Content coming soon.",
  alternates: { canonical: "/teaching" },
  openGraph: { url: "/teaching" },
};

export default function TeachingPage() {
  return (
    <>
      <SiteHeader />
      <PageShell>
        <div className="max-w-[1100px] mx-auto px-6 lg:px-14 py-16">
          <SectionHeading
            eyebrow="The Word"
            title="Teaching"
            subtitle="Biblical teaching on identity, purpose, and Kingdom activation. Content coming soon."
          />
          <div
            className="flex flex-col items-center justify-center py-20 rounded-2xl"
            style={{ background: "rgba(255,255,255,0.02)", border: "1px dashed rgba(197,138,50,0.2)" }}
          >
            <p
              className="text-[0.75rem] tracking-[0.2em] uppercase"
              style={{ color: "rgba(197,138,50,0.5)", fontFamily: "var(--font-montserrat)" }}
            >
              Teaching content coming soon
            </p>
            <p
              className="mt-2 text-[0.8rem]"
              style={{ color: "rgba(217,202,184,0.4)", fontFamily: "var(--font-montserrat)" }}
            >
              Subscribe below to be notified when new teachings are available.
            </p>
          </div>
        </div>
        <NewsletterSignup />
      </PageShell>
      <SiteFooter />
    </>
  );
}
