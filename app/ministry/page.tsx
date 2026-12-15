"use client";

import { useState } from "react";
import Image from "next/image";
import type { Metadata } from "next";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/ui/SiteFooter";
import PageShell from "@/components/ui/PageShell";
import SectionHeading from "@/components/ui/SectionHeading";
import NewsletterSignup from "@/components/ui/NewsletterSignup";

interface CardForm {
  yourName: string;
  yourEmail: string;
  recipientName: string;
  occasion: string;
  relationship: string;
  whatTheyMeanToYou: string;
  messageTheme: string;
  specialInstructions: string;
}

const emptyCardForm: CardForm = {
  yourName: "",
  yourEmail: "",
  recipientName: "",
  occasion: "",
  relationship: "",
  whatTheyMeanToYou: "",
  messageTheme: "",
  specialInstructions: "",
};

const inputStyle = {
  background: "rgba(255,255,255,0.05)",
  border: "1.5px solid rgba(197,138,50,0.3)",
  color: "#F5F4F3",
  fontFamily: "var(--font-montserrat)",
  borderRadius: "0.5rem",
  padding: "0.65rem 1rem",
  fontSize: "0.82rem",
  width: "100%",
  outline: "none",
};

const labelStyle: React.CSSProperties = {
  display: "block",
  fontSize: "0.62rem",
  letterSpacing: "0.2em",
  textTransform: "uppercase",
  color: "rgba(217,202,184,0.7)",
  fontFamily: "var(--font-montserrat)",
  marginBottom: "0.4rem",
  fontWeight: 500,
};

export const metadata: Metadata = {
  title: "The Ministry",
  description:
    "Definitely-Chosen Ministries offers prayer ministry, speaking engagements, custom greeting cards, prayer shawls, altar working, and teaching with Minister LaTonya Taylor.",
  alternates: { canonical: "/ministry" },
  openGraph: { url: "/ministry" },
};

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

export default function MinistryPage() {
  const [form, setForm] = useState<CardForm>(emptyCardForm);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    try {
      const res = await fetch("/api/cards/request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("Submission failed");
      setSubmitted(true);
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const services = [
    { icon: "🙏", title: "Prayer Ministry", desc: "Personal and corporate prayer, altar ministry, and intercession." },
    { icon: "🎤", title: "Speaking Engagements", desc: "Conferences, church services, women's events, and corporate gatherings." },
    { icon: "✉️", title: "Custom Greeting Cards", desc: "Personalized, prophetically-inspired cards for any occasion." },
    { icon: "🧣", title: "Prayer Shawls & Coverings", desc: "Handcrafted, anointed prayer shawls and lap stars made to order." },
    { icon: "📿", title: "Altar Working", desc: "Available for altar ministry at your church or event." },
    { icon: "📖", title: "Teaching & Discipleship", desc: "Biblical teaching on identity, purpose, and Kingdom activation." },
  ];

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
            style={{
              background: "radial-gradient(ellipse 60% 80% at 60% 50%, rgba(101,42,117,0.25) 0%, transparent 70%)",
            }}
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
          <div className="relative w-full h-64 sm:h-80 rounded-2xl overflow-hidden mb-16"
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
          <section aria-labelledby="services-heading" className="mb-20">
            <SectionHeading
              eyebrow="What We Do"
              title="Ministry Services"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {services.map((s) => (
                <div
                  key={s.title}
                  className="p-6 rounded-2xl transition-all duration-300 hover:-translate-y-1"
                  style={{
                    background: "rgba(255,255,255,0.03)",
                    border: "1px solid rgba(197,138,50,0.15)",
                  }}
                >
                  <span className="text-3xl mb-4 block" aria-hidden="true">{s.icon}</span>
                  <h3
                    className="text-[0.88rem] font-semibold tracking-[0.12em] uppercase text-[#F5F4F3] mb-2"
                    style={{ fontFamily: "var(--font-montserrat)" }}
                  >
                    {s.title}
                  </h3>
                  <p
                    className="text-[0.8rem] leading-relaxed"
                    style={{ color: "rgba(217,202,184,0.75)", fontFamily: "var(--font-montserrat)" }}
                  >
                    {s.desc}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Greeting Card Inquiry Form */}
          <section aria-labelledby="greeting-card-heading" className="mb-8">
            <SectionHeading
              eyebrow="Custom Greeting Cards"
              title="Request a Card"
              subtitle="Every card is personally crafted and prayed over. Fill out the form below and Minister Taylor will create something just for your person and occasion."
            />

            <div
              className="rounded-2xl overflow-hidden"
              style={{
                background: "rgba(255,255,255,0.02)",
                border: "1px solid rgba(197,138,50,0.2)",
              }}
            >
              <div
                className="px-6 py-4"
                style={{
                  background: "linear-gradient(135deg, #41204F, #652A75)",
                  borderBottom: "1px solid rgba(197,138,50,0.15)",
                }}
              >
                <p
                  className="text-[0.7rem] tracking-[0.2em] uppercase text-[rgba(245,213,141,0.8)]"
                  style={{ fontFamily: "var(--font-montserrat)" }}
                >
                  ✉️ Greeting Card Request Form
                </p>
              </div>

              <div className="p-6 lg:p-8">
                {submitted ? (
                  <div className="text-center py-10">
                    <div
                      className="inline-flex items-center justify-center w-16 h-16 rounded-full mb-5"
                      style={{ border: "2px solid #C58A32", background: "rgba(197,138,50,0.1)" }}
                    >
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                        <path d="M4 12 L10 18 L20 6" stroke="#F5D58D" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                    <h3
                      className="text-xl font-light tracking-[0.1em] uppercase text-[#F5F4F3] mb-3"
                      style={{ fontFamily: "var(--font-montserrat)" }}
                    >
                      Request Received!
                    </h3>
                    <p
                      className="text-[0.85rem] leading-relaxed max-w-md mx-auto"
                      style={{ color: "rgba(217,202,184,0.8)", fontFamily: "var(--font-montserrat)" }}
                    >
                      Minister Taylor will review your request and be in touch at{" "}
                      <strong style={{ color: "#F5D58D" }}>{form.yourEmail}</strong> within 2–3 business days.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label htmlFor="yourName" style={labelStyle}>Your Name</label>
                        <input id="yourName" name="yourName" required value={form.yourName} onChange={handleChange} style={inputStyle} />
                      </div>
                      <div>
                        <label htmlFor="yourEmail" style={labelStyle}>Your Email</label>
                        <input id="yourEmail" name="yourEmail" type="email" required value={form.yourEmail} onChange={handleChange} style={inputStyle} />
                      </div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label htmlFor="recipientName" style={labelStyle}>Recipient&apos;s Name</label>
                        <input id="recipientName" name="recipientName" required value={form.recipientName} onChange={handleChange} style={inputStyle} />
                      </div>
                      <div>
                        <label htmlFor="relationship" style={labelStyle}>Your Relationship to Them</label>
                        <input id="relationship" name="relationship" required value={form.relationship} onChange={handleChange} style={inputStyle} placeholder="e.g. mother, friend, pastor" />
                      </div>
                    </div>
                    <div>
                      <label htmlFor="occasion" style={labelStyle}>Occasion / Purpose</label>
                      <select id="occasion" name="occasion" required value={form.occasion} onChange={handleChange} style={inputStyle}>
                        <option value="" style={{ background: "#141016" }}>Select an occasion…</option>
                        {["Birthday", "Encouragement", "Healing / Hospital", "Bereavement", "Celebration", "Anniversary", "Just Because", "Other"].map((o) => (
                          <option key={o} value={o} style={{ background: "#141016" }}>{o}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="whatTheyMeanToYou" style={labelStyle}>What does this person mean to you?</label>
                      <textarea
                        id="whatTheyMeanToYou"
                        name="whatTheyMeanToYou"
                        required
                        rows={3}
                        value={form.whatTheyMeanToYou}
                        onChange={handleChange}
                        style={{ ...inputStyle, resize: "vertical" }}
                        placeholder="Share who they are to you and what you want them to feel when they read this card…"
                      />
                    </div>
                    <div>
                      <label htmlFor="messageTheme" style={labelStyle}>Message Theme or Scripture (optional)</label>
                      <input id="messageTheme" name="messageTheme" value={form.messageTheme} onChange={handleChange} style={inputStyle} placeholder="e.g. strength, healing, identity, Jeremiah 29:11" />
                    </div>
                    <div>
                      <label htmlFor="specialInstructions" style={labelStyle}>Any Special Instructions (optional)</label>
                      <textarea
                        id="specialInstructions"
                        name="specialInstructions"
                        rows={2}
                        value={form.specialInstructions}
                        onChange={handleChange}
                        style={{ ...inputStyle, resize: "vertical" }}
                        placeholder="Anything else Minister Taylor should know…"
                      />
                    </div>
                    {error && (
                      <p className="text-[0.78rem]" style={{ color: "#f87171", fontFamily: "var(--font-montserrat)" }}>
                        {error}
                      </p>
                    )}
                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full sm:w-auto px-10 py-3.5 rounded-full font-semibold text-[0.78rem] tracking-[0.12em] uppercase transition-all duration-300 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5D58D] disabled:opacity-50 disabled:cursor-not-allowed"
                      style={{
                        fontFamily: "var(--font-montserrat)",
                        background: "linear-gradient(135deg, #8B5E1A 0%, #C58A32 40%, #F5D58D 70%, #C58A32 100%)",
                        color: "#1a0e00",
                        boxShadow: "0 4px 16px rgba(197,138,50,0.3)",
                      }}
                    >
                      {submitting ? "Submitting…" : "Submit Request"}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </section>
        </div>

        <NewsletterSignup />
      </PageShell>
      <SiteFooter />
    </>
  );
}
