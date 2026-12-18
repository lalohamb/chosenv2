"use client";

import Image from "next/image";
import Link from "next/link";

import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/ui/SiteFooter";
import PageShell from "@/components/ui/PageShell";
import SectionHeading from "@/components/ui/SectionHeading";
import NewsletterSignup from "@/components/ui/NewsletterSignup";

const serviceJsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Definitely-Chosen Ministries",
  description: "Prayer ministry, speaking engagements, custom greeting cards, prayer shawls, and Kingdom activation.",
  url: "https://definitely-chosen.com/ministry",
  telephone: "+1-815-579-0015",
  address: { "@type": "PostalAddress", addressLocality: "Chicago", addressRegion: "IL", addressCountry: "US" },
  priceRange: "$",
};

const services = [
  {
    icon: "🙏",
    title: "Prayer Ministry",
    desc: "Personal and corporate prayer, altar ministry, and intercession.",
    detail: "Minister Taylor stands in the gap for individuals, families, and communities. Whether you need someone to agree with you in prayer or cover your situation before God — this is a safe place to bring your need.",
    accent: "rgba(101,42,117,0.25)",
    tag: "Intercession · Altar Ministry · Agreement Prayer",
  },
  {
    icon: "🎤",
    title: "Speaking Engagements",
    desc: "Conferences, church services, women's events, and corporate gatherings.",
    detail: "Minister Taylor brings a word that meets people where they are. Her delivery is anointed, direct, and rooted in the Word. She is available for one-day events, weekend conferences, and corporate chapel services.",
    accent: "rgba(197,138,50,0.12)",
    tag: "Women's Events · Conferences · Church Services",
    href: "/contact",
    cta: "Book a Speaking Engagement",
  },
  {
    icon: "✉️",
    title: "Custom Prayer Requests",
    desc: "Personalized, prophetically-inspired prayers for any occasion.",
    detail: "Every prayer is written by hand, prayed over, and crafted specifically for the person receiving it. No templates. No generic messages. Just a word from God for your person, delivered by email, text, or mail.",
    accent: "rgba(65,32,79,0.3)",
    tag: "Email · SMS · Mailed Letter",
    href: "/prayer-card",
    cta: "Request a Prayer",
  },
  {
    icon: "🧣",
    title: "Prayer Shawls & Coverings",
    desc: "Handcrafted, anointed prayer shawls and lap stars made to order.",
    detail: "Each shawl is made with intention and prayed over before it leaves Minister Taylor's hands. Testimonies have come from hospitals, grief, and seasons of warfare. These are not just fabric — they carry something.",
    accent: "rgba(101,42,117,0.2)",
    tag: "Prayer Shawls · Lap Stars · Prayer Towels",
    href: "/shop",
    cta: "Shop Anointed Products",
  },
  {
    icon: "📿",
    title: "Altar Working",
    desc: "Available for altar ministry at your church or event.",
    detail: "Minister Taylor moves under the leading of the Holy Spirit at the altar. She is available to serve at your church, conference, or event — laying hands, praying, and ministering to those who come forward.",
    accent: "rgba(197,138,50,0.1)",
    tag: "Laying On of Hands · Deliverance · Healing Prayer",
    href: "/contact",
    cta: "Invite Minister Taylor",
  },
  {
    icon: "📖",
    title: "Teaching & Discipleship",
    desc: "Biblical teaching on identity, purpose, and Kingdom activation.",
    detail: "Through books, devotionals, and intimate teaching settings, Minister Taylor helps believers understand who they are in God and how to walk in it. The goal is never information alone — it is transformation.",
    accent: "rgba(65,32,79,0.25)",
    tag: "Identity · Purpose · Kingdom Activation",
    href: "/teaching",
    cta: "Explore Teaching",
  },
];

export default function MinistryClient() {
  return (
    <>
      <SiteHeader />
      <PageShell>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }} />

        {/* Hero banner */}
        <div
          className="relative py-20 px-6 lg:px-14 overflow-hidden"
          style={{
            background: "linear-gradient(135deg, #08080B 0%, #41204F 60%, #08080B 100%)",
            borderBottom: "1px solid rgba(197,138,50,0.15)",
          }}
        >
          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none"
            style={{ background: "radial-gradient(ellipse 60% 80% at 60% 50%, rgba(101,42,117,0.25) 0%, transparent 70%)" }}
          />
          <div className="relative max-w-[1200px] mx-auto">
            <p
              className="text-[0.65rem] font-medium tracking-[0.35em] uppercase mb-3"
              style={{
                fontFamily: "var(--font-montserrat)",
                background: "linear-gradient(90deg, #F5D58D, #C58A32)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Definitely-Chosen Ministries
            </p>
            <h1
              className="text-4xl sm:text-5xl font-light tracking-[0.1em] uppercase text-[#F5F4F3] mb-4"
              style={{ fontFamily: "var(--font-montserrat)" }}
            >
              The Ministry
            </h1>
            <div className="h-[1px] w-14 mb-5" style={{ background: "linear-gradient(90deg, #C58A32, #F5D58D 50%, transparent)" }} />
            <p
              className="text-[0.9rem] leading-relaxed max-w-2xl"
              style={{ color: "rgba(217,202,184,0.85)", fontFamily: "var(--font-montserrat)" }}
            >
              Definitely-Chosen Ministries exists to equip, restore, and activate believers.
              Through prayer, teaching, custom-crafted products, and intimate gatherings,
              Minister LaTonya Taylor pours into people where they are and helps them move
              into where God is calling them.
            </p>
          </div>
        </div>

        <div className="max-w-[1200px] mx-auto px-6 lg:px-14 py-16">

          {/* Crown and Bible image */}
          <div
            className="relative w-full h-64 sm:h-80 rounded-2xl overflow-hidden mb-16"
            style={{ border: "1px solid rgba(197,138,50,0.2)" }}
          >
            <Image
              src="/images/Crown and Bible at Sunset.png"
              alt="Crown and Bible at sunset — symbol of Kingdom identity and the Word of God"
              fill
              className="object-cover"
              sizes="(max-width: 1200px) 100vw, 1200px"
            />
            <div
              className="absolute inset-0"
              style={{ background: "linear-gradient(90deg, rgba(8,8,11,0.6) 0%, transparent 60%)" }}
              aria-hidden="true"
            />
            <div className="absolute bottom-6 left-6">
              <p
                className="text-[0.65rem] tracking-[0.3em] uppercase font-medium mb-1"
                style={{ color: "#F5D58D", fontFamily: "var(--font-montserrat)" }}
              >
                Kingdom Identity
              </p>
              <p
                className="text-xl font-light tracking-[0.08em] uppercase text-[#F5F4F3]"
                style={{ fontFamily: "var(--font-montserrat)" }}
              >
                You Are Definitely Chosen
              </p>
            </div>
          </div>

          {/* Services grid */}
          <section aria-labelledby="services-heading" className="mb-16">
            <SectionHeading eyebrow="What We Do" title="Ministry Services" />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {services.map((s) => (
                <div
                  key={s.title}
                  className="flex flex-col p-7 rounded-2xl transition-all duration-300 hover:-translate-y-1"
                  style={{
                    background: `linear-gradient(145deg, ${s.accent} 0%, rgba(8,8,11,0.95) 100%)`,
                    border: "1px solid rgba(197,138,50,0.18)",
                  }}
                >
                  {/* Icon + tag */}
                  <div className="flex items-start justify-between mb-5">
                    <span
                      className="flex items-center justify-center w-12 h-12 rounded-xl text-2xl shrink-0"
                      style={{ background: "rgba(197,138,50,0.08)", border: "1px solid rgba(197,138,50,0.2)" }}
                      aria-hidden="true"
                    >
                      {s.icon}
                    </span>
                    <span
                      className="text-[0.55rem] tracking-[0.18em] uppercase font-medium text-right leading-relaxed"
                      style={{ color: "rgba(197,138,50,0.6)", fontFamily: "var(--font-montserrat)", maxWidth: "55%" }}
                    >
                      {s.tag}
                    </span>
                  </div>

                  {/* Title */}
                  <h3
                    className="text-[1rem] font-semibold tracking-[0.1em] uppercase text-[#F5F4F3] mb-2"
                    style={{ fontFamily: "var(--font-montserrat)" }}
                  >
                    {s.title}
                  </h3>

                  {/* Short desc */}
                  <p
                    className="text-[0.78rem] font-medium mb-3"
                    style={{ color: "#C58A32", fontFamily: "var(--font-montserrat)" }}
                  >
                    {s.desc}
                  </p>

                  {/* Divider */}
                  <div className="h-px mb-4" style={{ background: "linear-gradient(90deg, rgba(197,138,50,0.3), transparent)" }} />

                  {/* Detail */}
                  <p
                    className="text-[0.78rem] leading-[1.85] flex-1"
                    style={{ color: "rgba(217,202,184,0.7)", fontFamily: "var(--font-montserrat)" }}
                  >
                    {s.detail}
                  </p>

                  {/* CTA */}
                  {s.href && (
                    <Link
                      href={s.href}
                      className="inline-flex items-center gap-1.5 mt-5 text-[0.7rem] tracking-[0.12em] uppercase font-semibold transition-colors hover:text-[#F5D58D] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C58A32] rounded"
                      style={{ color: "#C58A32", fontFamily: "var(--font-montserrat)" }}
                    >
                      {s.cta} <span aria-hidden="true">→</span>
                    </Link>
                  )}
                </div>
              ))}
            </div>
          </section>
        </div>

        <NewsletterSignup />
      </PageShell>
      <SiteFooter />
    </>
  );
}
