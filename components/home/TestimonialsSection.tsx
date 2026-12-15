"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { testimonials } from "@/data/testimonials";
import SectionHeading from "@/components/ui/SectionHeading";

const inputStyle: React.CSSProperties = {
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

function TestimonyForm() {
  const [form, setForm] = useState({ name: "", product: "", quote: "" });
  const [status, setStatus] = useState<"idle" | "submitting" | "done" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    try {
      const res = await fetch("/api/testimonials", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error();
      setStatus("done");
    } catch {
      setStatus("error");
    }
  };

  if (status === "done") {
    return (
      <p className="text-center text-[0.82rem] py-6" style={{ color: "rgba(217,202,184,0.7)", fontFamily: "var(--font-montserrat)" }}>
        Thank you — your testimony has been received and will appear after review.
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3 max-w-lg mx-auto">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label htmlFor="t-name" className="sr-only">Your Name</label>
          <input
            id="t-name"
            placeholder="Your name"
            required
            value={form.name}
            onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
            style={inputStyle}
          />
        </div>
        <div>
          <label htmlFor="t-product" className="sr-only">Product or Service (optional)</label>
          <input
            id="t-product"
            placeholder="Product or service (optional)"
            value={form.product}
            onChange={(e) => setForm((p) => ({ ...p, product: e.target.value }))}
            style={inputStyle}
          />
        </div>
      </div>
      <div>
        <label htmlFor="t-quote" className="sr-only">Your Testimony</label>
        <textarea
          id="t-quote"
          placeholder="Share what God did…"
          required
          rows={3}
          value={form.quote}
          onChange={(e) => setForm((p) => ({ ...p, quote: e.target.value }))}
          style={{ ...inputStyle, resize: "vertical" }}
        />
      </div>
      {status === "error" && (
        <p className="text-[0.75rem]" style={{ color: "#f87171", fontFamily: "var(--font-montserrat)" }}>
          Something went wrong. Please try again.
        </p>
      )}
      <button
        type="submit"
        disabled={status === "submitting"}
        className="w-full py-3 rounded-full font-semibold text-[0.75rem] tracking-[0.12em] uppercase transition-all duration-300 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5D58D] disabled:opacity-50"
        style={{
          fontFamily: "var(--font-montserrat)",
          background: "linear-gradient(135deg, #8B5E1A 0%, #C58A32 40%, #F5D58D 70%, #C58A32 100%)",
          color: "#1a0e00",
          boxShadow: "0 4px 16px rgba(197,138,50,0.25)",
        }}
      >
        {status === "submitting" ? "Submitting…" : "Submit Testimony"}
      </button>
    </form>
  );
}

export default function TestimonialsSection() {
  const [showForm, setShowForm] = useState(false);

  return (
    <section
      className="relative py-20 px-6 lg:px-14 overflow-hidden"
      aria-labelledby="testimonials-heading"
      style={{ background: "linear-gradient(180deg, #08080B 0%, #141016 50%, #08080B 100%)" }}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 70% 50% at 50% 50%, rgba(65,32,79,0.18) 0%, transparent 70%)",
        }}
      />

      <div className="relative max-w-[1400px] mx-auto">
        <div id="testimonials-heading">
          <SectionHeading
            eyebrow="What People Are Saying"
            title="Testimonies"
            subtitle="The anointing on these products and this ministry is real. Here is what the community has experienced."
            center
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-4">
          {testimonials.map((t, i) => (
            <motion.blockquote
              key={t.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="relative flex flex-col p-6 rounded-2xl"
              style={{
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(197,138,50,0.18)",
              }}
            >
              <span
                aria-hidden="true"
                className="absolute top-4 right-5 text-5xl leading-none select-none"
                style={{ color: "rgba(197,138,50,0.15)", fontFamily: "Georgia, serif" }}
              >
                &ldquo;
              </span>

              {t.product && (
                <p
                  className="text-[0.6rem] tracking-[0.25em] uppercase mb-3 font-medium"
                  style={{ color: "#C58A32", fontFamily: "var(--font-montserrat)" }}
                >
                  {t.product}
                </p>
              )}

              <p
                className="text-[0.85rem] leading-relaxed flex-1 mb-5"
                style={{ color: "rgba(245,244,243,0.82)", fontFamily: "var(--font-montserrat)" }}
              >
                &ldquo;{t.quote}&rdquo;
              </p>

              <footer>
                <div
                  className="h-[1px] w-8 mb-3"
                  style={{ background: "linear-gradient(90deg, #C58A32, transparent)" }}
                />
                <cite
                  className="not-italic text-[0.75rem] font-medium tracking-[0.1em]"
                  style={{ color: "#D9CAB8", fontFamily: "var(--font-montserrat)" }}
                >
                  — {t.name}
                </cite>
              </footer>
            </motion.blockquote>
          ))}
        </div>

        {/* Share testimony */}
        <div className="mt-12 text-center">
          {!showForm ? (
            <button
              onClick={() => setShowForm(true)}
              className="px-6 py-3 rounded-full text-[0.72rem] font-medium tracking-[0.12em] uppercase transition-all duration-200 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C58A32]"
              style={{
                fontFamily: "var(--font-montserrat)",
                border: "1.5px solid rgba(197,138,50,0.35)",
                color: "#F5D58D",
                background: "rgba(197,138,50,0.06)",
              }}
            >
              Share Your Testimony
            </button>
          ) : (
            <div className="mt-6">
              <p
                className="text-[0.65rem] tracking-[0.25em] uppercase mb-4 font-medium"
                style={{ color: "#C58A32", fontFamily: "var(--font-montserrat)" }}
              >
                Share What God Did
              </p>
              <TestimonyForm />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
