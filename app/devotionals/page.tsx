"use client";

import { useState } from "react";
import { BookOpen, Mail } from "lucide-react";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/ui/SiteFooter";
import PageShell from "@/components/ui/PageShell";
import SectionHeading from "@/components/ui/SectionHeading";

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

const devotionals = [
  {
    id: 1,
    week: "This Week",
    title: "This Is Not Your Final Chapter",
    scripture: "Joel 2:25",
    scriptureText: '"I will restore to you the years that the swarming locust has eaten."',
    body: "Whatever has been taken from you — time, relationships, health, opportunity — God is a God of restoration. He does not just give you something new; He restores what was lost. The years the enemy stole are not gone forever. God can compress time and bring back what you thought was gone. Do not write yourself off. Do not let the enemy convince you that your best days are behind you. Your story is still being written, and God is not finished with you yet.",
  },
  {
    id: 2,
    week: "Last Week",
    title: "The Peace That Passes Understanding",
    scripture: "Philippians 4:7",
    scriptureText: '"And the peace of God, which transcends all understanding, will guard your hearts and your minds in Christ Jesus."',
    body: "You don't have to understand everything to have peace. That is the miracle of God's peace — it operates beyond the limits of your mind. When the situation makes no sense, when the report is bad, when the door closed and you don't know why — His peace can still show up and stand guard over your heart. Stop trying to figure it out and start trusting the One who already has. Pray. Give it to Him. Let His peace do what your mind cannot.",
  },
  {
    id: 3,
    week: "Two Weeks Ago",
    title: "You Were Chosen Before You Were Formed",
    scripture: "Jeremiah 1:5",
    scriptureText: '"Before I formed you in the womb I knew you, before you were born I set you apart."',
    body: "There is no accident in your existence. Before your name was spoken by anyone on earth, God had already called you by name. The enemy wants you to believe your life is a mistake — that you are too broken, too late, too far gone. But God's word says otherwise. He formed you with intention. He set you apart before you took your first breath. Today, stand on this truth: you are not an afterthought. You are a deliberate act of God. Walk like it.",
  },
];

export default function DevotionalsPage() {
  const [form, setForm] = useState({ firstName: "", email: "" });
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await fetch("/api/devotionals/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error();
      setStatus("success");
      setForm({ firstName: "", email: "" });
    } catch {
      setStatus("error");
    } finally {
      setSubmitting(false);
    }
  };

  const [featured, ...archive] = devotionals;

  return (
    <>
      <SiteHeader />
      <PageShell>
        {/* Hero */}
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
              Weekly Devotionals
            </h1>
            <div className="h-[1px] w-14 mb-5" style={{ background: "linear-gradient(90deg, #C58A32, #F5D58D 50%, transparent)" }} />
            <p
              className="text-[0.9rem] leading-relaxed max-w-2xl"
              style={{ color: "rgba(217,202,184,0.85)", fontFamily: "var(--font-montserrat)" }}
            >
              Every week, Minister LaTonya Taylor releases a word to encourage, strengthen, and
              activate you. Subscribe below to receive it directly in your inbox.
            </p>
          </div>
        </div>

        <div className="max-w-[1200px] mx-auto px-6 lg:px-14 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">

            {/* Left — devotionals */}
            <div className="lg:col-span-2 space-y-10">
              <SectionHeading eyebrow="The Word" title="This Week's Devotional" />

              {/* Featured */}
              <article
                className="rounded-2xl overflow-hidden"
                style={{
                  background: "rgba(255,255,255,0.03)",
                  border: "1px solid rgba(197,138,50,0.25)",
                }}
              >
                <div
                  className="px-6 py-4 flex items-center gap-3"
                  style={{
                    background: "linear-gradient(135deg, #41204F, #652A75)",
                    borderBottom: "1px solid rgba(197,138,50,0.2)",
                  }}
                >
                  <BookOpen size={14} color="rgba(245,213,141,0.8)" aria-hidden="true" />
                  <p
                    className="text-[0.65rem] tracking-[0.3em] uppercase font-medium"
                    style={{ color: "rgba(245,213,141,0.8)", fontFamily: "var(--font-montserrat)" }}
                  >
                    {featured.week}
                  </p>
                </div>
                <div className="p-7">
                  <h2
                    className="text-2xl font-light tracking-[0.06em] text-[#F5F4F3] mb-4"
                    style={{ fontFamily: "var(--font-montserrat)" }}
                  >
                    {featured.title}
                  </h2>
                  <div
                    className="px-5 py-4 rounded-xl mb-6"
                    style={{
                      background: "rgba(197,138,50,0.07)",
                      borderLeft: "3px solid #C58A32",
                    }}
                  >
                    <p
                      className="text-[0.7rem] tracking-[0.2em] uppercase font-medium mb-1"
                      style={{ color: "#C58A32", fontFamily: "var(--font-montserrat)" }}
                    >
                      {featured.scripture}
                    </p>
                    <p
                      className="text-[0.88rem] leading-relaxed italic"
                      style={{ color: "rgba(245,244,243,0.85)", fontFamily: "var(--font-cormorant)", fontSize: "1.05rem" }}
                    >
                      {featured.scriptureText}
                    </p>
                  </div>
                  <p
                    className="text-[0.88rem] leading-[1.9]"
                    style={{ color: "rgba(217,202,184,0.85)", fontFamily: "var(--font-montserrat)" }}
                  >
                    {featured.body}
                  </p>
                </div>
              </article>

              {/* Archive */}
              {archive.length > 0 && (
                <div>
                  <p
                    className="text-[0.62rem] tracking-[0.3em] uppercase font-medium mb-5"
                    style={{ color: "#C58A32", fontFamily: "var(--font-montserrat)" }}
                  >
                    Previous Devotionals
                  </p>
                  <div className="space-y-5">
                    {archive.map((d) => (
                      <article
                        key={d.id}
                        className="p-6 rounded-2xl"
                        style={{
                          background: "rgba(255,255,255,0.02)",
                          border: "1px solid rgba(197,138,50,0.15)",
                        }}
                      >
                        <p
                          className="text-[0.58rem] tracking-[0.25em] uppercase font-medium mb-2"
                          style={{ color: "rgba(197,138,50,0.6)", fontFamily: "var(--font-montserrat)" }}
                        >
                          {d.week}
                        </p>
                        <h3
                          className="text-[1rem] font-medium tracking-[0.04em] text-[#F5F4F3] mb-2"
                          style={{ fontFamily: "var(--font-montserrat)" }}
                        >
                          {d.title}
                        </h3>
                        <p
                          className="text-[0.75rem] italic mb-3"
                          style={{ color: "#C58A32", fontFamily: "var(--font-cormorant)", fontSize: "0.9rem" }}
                        >
                          {d.scripture} — {d.scriptureText}
                        </p>
                        <p
                          className="text-[0.82rem] leading-[1.85] line-clamp-3"
                          style={{ color: "rgba(217,202,184,0.7)", fontFamily: "var(--font-montserrat)" }}
                        >
                          {d.body}
                        </p>
                      </article>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Right — subscribe */}
            <div className="lg:col-span-1">
              <div className="sticky top-8">
                <div
                  className="rounded-2xl overflow-hidden"
                  style={{
                    background: "rgba(255,255,255,0.02)",
                    border: "1px solid rgba(197,138,50,0.25)",
                  }}
                >
                  <div
                    className="px-6 py-5"
                    style={{
                      background: "linear-gradient(135deg, #41204F, #652A75)",
                      borderBottom: "1px solid rgba(197,138,50,0.2)",
                    }}
                  >
                    <div
                      className="inline-flex items-center justify-center w-10 h-10 rounded-full mb-3"
                      style={{ border: "1.5px solid rgba(245,213,141,0.5)", background: "rgba(197,138,50,0.15)" }}
                    >
                      <Mail size={16} color="#F5D58D" aria-hidden="true" />
                    </div>
                    <h2
                      className="text-lg font-light tracking-[0.1em] uppercase text-[#F5F4F3]"
                      style={{ fontFamily: "var(--font-montserrat)" }}
                    >
                      Get the Weekly Word
                    </h2>
                    <p
                      className="text-[0.75rem] mt-1"
                      style={{ color: "rgba(245,244,243,0.65)", fontFamily: "var(--font-montserrat)" }}
                    >
                      Every week. Free. Straight to your inbox.
                    </p>
                  </div>

                  <div className="p-6">
                    {status === "success" ? (
                      <div className="text-center py-6">
                        <div
                          className="inline-flex items-center justify-center w-14 h-14 rounded-full mb-4"
                          style={{ border: "2px solid #C58A32", background: "rgba(197,138,50,0.1)" }}
                        >
                          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                            <path d="M4 12 L10 18 L20 6" stroke="#F5D58D" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </div>
                        <p
                          className="text-[0.88rem] font-medium tracking-[0.06em] uppercase text-[#F5F4F3] mb-2"
                          style={{ fontFamily: "var(--font-montserrat)" }}
                        >
                          You&apos;re Subscribed!
                        </p>
                        <p
                          className="text-[0.78rem] leading-relaxed"
                          style={{ color: "rgba(217,202,184,0.75)", fontFamily: "var(--font-montserrat)" }}
                        >
                          Look for your first devotional in your inbox this week.
                        </p>
                      </div>
                    ) : (
                      <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                          <label htmlFor="firstName" style={labelStyle}>First Name</label>
                          <input
                            id="firstName"
                            name="firstName"
                            required
                            value={form.firstName}
                            onChange={handleChange}
                            style={inputStyle}
                            placeholder="Your first name"
                          />
                        </div>
                        <div>
                          <label htmlFor="dev-email" style={labelStyle}>Email Address</label>
                          <input
                            id="dev-email"
                            name="email"
                            type="email"
                            required
                            value={form.email}
                            onChange={handleChange}
                            style={inputStyle}
                            placeholder="your@email.com"
                          />
                        </div>
                        {status === "error" && (
                          <p className="text-[0.75rem]" style={{ color: "#f87171", fontFamily: "var(--font-montserrat)" }}>
                            Something went wrong. Please try again.
                          </p>
                        )}
                        <button
                          type="submit"
                          disabled={submitting}
                          className="w-full py-3.5 rounded-full font-semibold text-[0.78rem] tracking-[0.12em] uppercase transition-all duration-300 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5D58D] disabled:opacity-50 disabled:cursor-not-allowed"
                          style={{
                            fontFamily: "var(--font-montserrat)",
                            background: "linear-gradient(135deg, #8B5E1A 0%, #C58A32 40%, #F5D58D 70%, #C58A32 100%)",
                            color: "#1a0e00",
                            boxShadow: "0 4px 16px rgba(197,138,50,0.3)",
                          }}
                        >
                          {submitting ? "Subscribing…" : "Subscribe — It's Free"}
                        </button>
                        <p
                          className="text-[0.68rem] text-center"
                          style={{ color: "rgba(217,202,184,0.4)", fontFamily: "var(--font-montserrat)" }}
                        >
                          No spam. Unsubscribe anytime.
                        </p>
                      </form>
                    )}
                  </div>
                </div>

                {/* Quote card */}
                <div
                  className="mt-6 p-6 rounded-2xl text-center"
                  style={{
                    background: "rgba(197,138,50,0.05)",
                    border: "1px solid rgba(197,138,50,0.15)",
                  }}
                >
                  <blockquote
                    className="text-lg font-light italic leading-relaxed text-[#F5F4F3]"
                    style={{ fontFamily: "var(--font-cormorant)" }}
                  >
                    &ldquo;The word of God is alive and active — let it work in you this week.&rdquo;
                  </blockquote>
                  <p
                    className="mt-3 text-[0.65rem] tracking-[0.2em] uppercase"
                    style={{ color: "#C58A32", fontFamily: "var(--font-montserrat)" }}
                  >
                    — Minister LaTonya Taylor
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </PageShell>
      <SiteFooter />
    </>
  );
}
