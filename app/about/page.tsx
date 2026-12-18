import Image from "next/image";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/ui/SiteFooter";
import PageShell from "@/components/ui/PageShell";
import SectionHeading from "@/components/ui/SectionHeading";
import NewsletterSignup from "@/components/ui/NewsletterSignup";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Minister LaTonya Taylor",
  description:
    "Learn about Minister LaTonya Taylor, founder of Definitely-Chosen Ministries — speaker, author, altar worker, and prayer minister based in the Chicago area.",
  alternates: { canonical: "/about" },
  openGraph: { url: "/about" },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "LaTonya Taylor",
  jobTitle: "Minister",
  worksFor: { "@type": "Organization", name: "Definitely-Chosen Ministries" },
  address: { "@type": "PostalAddress", addressLocality: "Chicago", addressRegion: "IL", addressCountry: "US" },
  sameAs: [
    "https://www.instagram.com/definitelychosen",
    "https://www.facebook.com/definitelychosen",
  ],
};

export default function AboutPage() {
  return (
    <>
      <SiteHeader />
      <PageShell>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />
        <div className="max-w-[1100px] mx-auto px-6 lg:px-14 py-16">
          <SectionHeading
            eyebrow="The Minister"
            title="About LaTonya Taylor"
            subtitle="Called, equipped, and definitely chosen."
          />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16 items-stretch">
            <div className="space-y-5">
              {[
                `Minister LaTonya Taylor is the founder of Definitely-Chosen Ministries LLC — a Spirit-led ministry rooted in identity, restoration, and Kingdom activation. Based in the Chicago area, she has been walking in her calling through prayer, teaching, altar ministry, and custom-crafted spiritual products.`,
                `The name "Definitely Chosen" came from a place of revelation. When the domain "Chosen" was already taken, God made it clear — it wasn't just Chosen, it was *Definitely* Chosen. That certainty is the heartbeat of everything this ministry does.`,
                `What began with custom greeting cards — sent to service members, hospital patients, and people in need during COVID — grew into a full ministry of prayer shawls, anointed oil, apparel, books, and intimate gatherings. Every product is prayed over. Every card is personal. Every event is intentional.`,
                `Minister Taylor is also a speaker, altar worker, and author. She has written her first book and is currently working on two more. She is developing a Prayer CD series — downloadable prayer audio covering health, finances, identity, and more — and is preparing for quarterly gatherings and speaking engagements across the country.`,
                `Her heart is simple: to hear where people are stuck and help them move from that hard place into the fullness of what God has for them.`,
              ].map((para, i) => (
                <p
                  key={i}
                  className="text-[0.88rem] leading-[1.85]"
                  style={{ color: "rgba(217,202,184,0.85)", fontFamily: "var(--font-montserrat)" }}
                >
                  {para}
                </p>
              ))}
            </div>

            {/* Profile photo */}
            <div
              className="relative w-full min-h-[500px] rounded-2xl overflow-hidden"
              style={{ border: "1px solid rgba(197,138,50,0.2)" }}
            >
              <Image
                src="/images/830695429_10243293466654501_8675258495311865936_n.jpg"
                alt="Minister LaTonya Taylor, founder of Definitely-Chosen Ministries"
                fill
                className="object-cover object-top"
                sizes="(max-width: 1024px) 100vw, 550px"
                priority
              />
              <div
                className="absolute inset-0"
                style={{ background: "linear-gradient(to top, rgba(8,8,11,0.5) 0%, transparent 50%)" }}
                aria-hidden="true"
              />
            </div>
          </div>
          <div
            className="p-8 rounded-2xl text-center"
            style={{
              background: "rgba(197,138,50,0.05)",
              border: "1px solid rgba(197,138,50,0.18)",
            }}
          >
            <p
              className="text-[0.65rem] tracking-[0.3em] uppercase mb-3 font-medium"
              style={{ color: "#C58A32", fontFamily: "var(--font-montserrat)" }}
            >
              The Mission
            </p>
            <blockquote
              className="text-xl sm:text-2xl font-light tracking-[0.06em] text-[#F5F4F3] italic"
              style={{ fontFamily: "var(--font-cormorant)" }}
            >
              &ldquo;Equip. Restore. Activate. You are Definitely Chosen.&rdquo;
            </blockquote>
          </div>
        </div>

        <NewsletterSignup />
      </PageShell>
      <SiteFooter />
    </>
  );
}
