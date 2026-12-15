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

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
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

            {/* Bio card */}
            <div
              className="rounded-2xl p-8 h-fit"
              style={{
                background: "linear-gradient(135deg, rgba(65,32,79,0.4) 0%, rgba(8,8,11,0.8) 100%)",
                border: "1px solid rgba(197,138,50,0.2)",
              }}
            >
              <p
                className="text-[0.6rem] tracking-[0.3em] uppercase mb-4 font-medium"
                style={{ color: "#C58A32", fontFamily: "var(--font-montserrat)" }}
              >
                Ministry At a Glance
              </p>
              {[
                { label: "Founded", value: "2019" },
                { label: "Based In", value: "Chicago Area, IL" },
                { label: "Ministry Focus", value: "Identity · Restoration · Activation" },
                { label: "Products", value: "Apparel, Prayer Shawls, Books, Digital Downloads" },
                { label: "Events", value: "Quarterly Gatherings · Speaking Engagements" },
                { label: "Social", value: "@definitelychosen (Instagram & Facebook)" },
                { label: "Phone", value: "(815) 579-0015" },
              ].map(({ label, value }) => (
                <div
                  key={label}
                  className="flex flex-col sm:flex-row sm:items-start gap-1 sm:gap-4 py-3"
                  style={{ borderBottom: "1px solid rgba(197,138,50,0.1)" }}
                >
                  <span
                    className="text-[0.62rem] tracking-[0.2em] uppercase font-medium shrink-0 sm:w-28"
                    style={{ color: "#C58A32", fontFamily: "var(--font-montserrat)" }}
                  >
                    {label}
                  </span>
                  <span
                    className="text-[0.82rem]"
                    style={{ color: "rgba(245,244,243,0.85)", fontFamily: "var(--font-montserrat)" }}
                  >
                    {value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Mission pillars */}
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
