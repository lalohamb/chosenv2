import Link from "next/link";
import { BookOpen, Download, Music } from "lucide-react";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/ui/SiteFooter";
import PageShell from "@/components/ui/PageShell";
import SectionHeading from "@/components/ui/SectionHeading";
import NewsletterSignup from "@/components/ui/NewsletterSignup";
import { products } from "@/data/products";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Resources — Books & Prayer Downloads",
  description:
    "Books and downloadable prayer audio from Minister LaTonya Taylor — covering health, finances, identity, and purpose.",
  alternates: { canonical: "/resources" },
  openGraph: { url: "/resources" },
};

export default function ResourcesPage() {
  const books = products.filter((p) => p.category === "book");
  const digitalDownloads = products.filter((p) => p.category === "digital");

  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Books and Prayer Downloads — Definitely-Chosen Ministries",
    itemListElement: [...books, ...digitalDownloads].map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": p.category === "book" ? "Book" : "Product",
        name: p.name,
        description: p.description,
        offers: { "@type": "Offer", price: p.price, priceCurrency: "USD", availability: "https://schema.org/InStock" },
      },
    })),
  };

  return (
    <>
      <SiteHeader />
      <PageShell>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }} />
        <div className="max-w-[1200px] mx-auto px-6 lg:px-14 py-16">

          {/* Books Section */}
          <section aria-labelledby="books-heading" className="mb-20">
            <SectionHeading
              eyebrow="Written Word"
              title="Books"
              subtitle="Minister LaTonya Taylor has written from a place of revelation and personal testimony. These books are tools for your journey."
            />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {books.map((book) => (
                <div
                  key={book.id}
                  className="flex flex-col rounded-2xl overflow-hidden"
                  style={{
                    background: "rgba(255,255,255,0.03)",
                    border: "1px solid rgba(197,138,50,0.2)",
                  }}
                >
                  {/* Book cover placeholder */}
                  <div
                    className="flex flex-col items-center justify-center h-52 gap-3"
                    style={{
                      background: "linear-gradient(135deg, #41204F 0%, #652A75 60%, #A83C9B 100%)",
                      borderBottom: "1px solid rgba(197,138,50,0.15)",
                    }}
                  >
                    <BookOpen size={40} color="rgba(245,213,141,0.7)" aria-hidden="true" />
                    <p
                      className="text-[0.7rem] tracking-[0.2em] uppercase text-center px-4"
                      style={{ color: "rgba(245,213,141,0.6)", fontFamily: "var(--font-montserrat)" }}
                    >
                      {book.name}
                    </p>
                  </div>

                  <div className="flex flex-col flex-1 p-6">
                    <p
                      className="text-[0.58rem] tracking-[0.25em] uppercase mb-2 font-medium"
                      style={{ color: "#C58A32", fontFamily: "var(--font-montserrat)" }}
                    >
                      Minister LaTonya Taylor
                    </p>
                    <h3
                      className="text-[1rem] font-medium tracking-[0.05em] text-[#F5F4F3] mb-3"
                      style={{ fontFamily: "var(--font-montserrat)" }}
                    >
                      {book.name}
                    </h3>
                    <p
                      className="text-[0.8rem] leading-relaxed flex-1 mb-5"
                      style={{ color: "rgba(217,202,184,0.75)", fontFamily: "var(--font-montserrat)" }}
                    >
                      {book.description}
                    </p>

                    <div className="flex items-center justify-between">
                      <span
                        className="text-lg font-semibold"
                        style={{
                          fontFamily: "var(--font-montserrat)",
                          background: "linear-gradient(90deg, #F5D58D, #C58A32)",
                          WebkitBackgroundClip: "text",
                          WebkitTextFillColor: "transparent",
                          backgroundClip: "text",
                        }}
                      >
                        ${book.price}
                      </span>
                      <Link
                        href="/shop"
                        className="px-5 py-2.5 rounded-full font-semibold text-[0.72rem] tracking-[0.1em] uppercase transition-all duration-200 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5D58D]"
                        style={{
                          fontFamily: "var(--font-montserrat)",
                          background: "linear-gradient(135deg, #8B5E1A, #C58A32 50%, #F5D58D)",
                          color: "#1a0e00",
                          boxShadow: "0 2px 12px rgba(197,138,50,0.3)",
                        }}
                      >
                        Order Now
                      </Link>
                    </div>
                  </div>
                </div>
              ))}

              {/* Coming soon cards */}
              {[1, 2].map((n) => (
                <div
                  key={`coming-${n}`}
                  className="flex flex-col items-center justify-center rounded-2xl h-64"
                  style={{
                    background: "rgba(255,255,255,0.02)",
                    border: "1px dashed rgba(197,138,50,0.2)",
                  }}
                >
                  <BookOpen size={28} color="rgba(197,138,50,0.3)" aria-hidden="true" />
                  <p
                    className="mt-3 text-[0.72rem] tracking-[0.2em] uppercase"
                    style={{ color: "rgba(197,138,50,0.4)", fontFamily: "var(--font-montserrat)" }}
                  >
                    Coming Soon
                  </p>
                  <p
                    className="mt-1 text-[0.7rem]"
                    style={{ color: "rgba(217,202,184,0.3)", fontFamily: "var(--font-montserrat)" }}
                  >
                    New title in progress
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Prayer CD / Digital Downloads */}
          <section aria-labelledby="downloads-heading">
            <SectionHeading
              eyebrow="Digital Downloads"
              title="Prayer CD Series"
              subtitle="Downloadable prayer audio covering specific areas of your life. Play it, listen, and receive. Each prayer is spoken with authority and anointing."
            />

            {/* How it works */}
            <div
              className="flex flex-col sm:flex-row gap-4 mb-10 p-5 rounded-xl"
              style={{
                background: "rgba(197,138,50,0.06)",
                border: "1px solid rgba(197,138,50,0.18)",
              }}
            >
              {[
                { icon: <Download size={16} color="#F5D58D" />, text: "Purchase below" },
                { icon: <Music size={16} color="#F5D58D" />, text: "Receive download link by email" },
                { icon: <span style={{ fontSize: "1rem" }}>🙏</span>, text: "Play, listen, and receive" },
              ].map((step, i) => (
                <div key={i} className="flex items-center gap-3 flex-1">
                  <div
                    className="flex items-center justify-center w-8 h-8 rounded-full shrink-0"
                    style={{ border: "1px solid rgba(197,138,50,0.4)", background: "rgba(197,138,50,0.08)" }}
                  >
                    {step.icon}
                  </div>
                  <p
                    className="text-[0.8rem]"
                    style={{ color: "rgba(217,202,184,0.8)", fontFamily: "var(--font-montserrat)" }}
                  >
                    {step.text}
                  </p>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {digitalDownloads.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-1"
                  style={{
                    background: "rgba(255,255,255,0.03)",
                    border: "1px solid rgba(197,138,50,0.18)",
                  }}
                >
                  {/* Audio visual */}
                  <div
                    className="flex flex-col items-center justify-center h-32 gap-2"
                    style={{
                      background: "linear-gradient(135deg, #08080B 0%, #41204F 100%)",
                      borderBottom: "1px solid rgba(197,138,50,0.12)",
                    }}
                  >
                    <Music size={28} color="rgba(245,213,141,0.6)" aria-hidden="true" />
                    <div className="flex gap-1">
                      {[3, 5, 4, 6, 3, 5, 4].map((h, i) => (
                        <div
                          key={i}
                          className="w-1 rounded-full"
                          style={{ height: h * 4, background: "rgba(197,138,50,0.4)" }}
                        />
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-col flex-1 p-5">
                    <p
                      className="text-[0.58rem] tracking-[0.25em] uppercase mb-1 font-medium"
                      style={{ color: "#C58A32", fontFamily: "var(--font-montserrat)" }}
                    >
                      Digital Download
                    </p>
                    <h3
                      className="text-[0.92rem] font-medium tracking-[0.04em] text-[#F5F4F3] mb-2 flex-1"
                      style={{ fontFamily: "var(--font-montserrat)" }}
                    >
                      {item.name}
                    </h3>
                    <p
                      className="text-[0.78rem] leading-relaxed mb-4"
                      style={{ color: "rgba(217,202,184,0.7)", fontFamily: "var(--font-montserrat)" }}
                    >
                      {item.description}
                    </p>
                    <div className="flex items-center justify-between">
                      <span
                        className="text-lg font-semibold"
                        style={{
                          fontFamily: "var(--font-montserrat)",
                          background: "linear-gradient(90deg, #F5D58D, #C58A32)",
                          WebkitBackgroundClip: "text",
                          WebkitTextFillColor: "transparent",
                          backgroundClip: "text",
                        }}
                      >
                        ${item.price}
                      </span>
                      <Link
                        href="/shop"
                        className="flex items-center gap-1.5 px-4 py-2.5 rounded-full font-semibold text-[0.72rem] tracking-[0.1em] uppercase transition-all duration-200 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5D58D]"
                        style={{
                          fontFamily: "var(--font-montserrat)",
                          background: "linear-gradient(135deg, #8B5E1A, #C58A32 50%, #F5D58D)",
                          color: "#1a0e00",
                          boxShadow: "0 2px 12px rgba(197,138,50,0.3)",
                        }}
                      >
                        <Download size={11} aria-hidden="true" /> Get It
                      </Link>
                    </div>
                  </div>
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
