"use client";

import { useState } from "react";
import { Mail } from "lucide-react";

export default function NewsletterSignup() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      if (!res.ok) throw new Error("Subscription failed");
      setStatus("success");
      setEmail("");
    } catch {
      setStatus("error");
    }
  };

  return (
    <section
      className="relative py-16 px-6 overflow-hidden"
      style={{
        background: "linear-gradient(135deg, #141016 0%, #41204F 100%)",
        borderTop: "1px solid rgba(197,138,50,0.2)",
        borderBottom: "1px solid rgba(197,138,50,0.2)",
      }}
    >
      {/* Ambient glow */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 80% at 50% 50%, rgba(197,138,50,0.06) 0%, transparent 70%)",
        }}
      />

      <div className="relative max-w-xl mx-auto text-center">
        <div
          className="inline-flex items-center justify-center w-12 h-12 rounded-full mb-5"
          style={{ border: "1.5px solid #C58A32", background: "rgba(197,138,50,0.1)" }}
        >
          <Mail size={20} color="#F5D58D" aria-hidden="true" />
        </div>

        <p
          className="text-[0.65rem] font-medium tracking-[0.35em] uppercase mb-2"
          style={{
            fontFamily: "var(--font-montserrat)",
            background: "linear-gradient(90deg, #F5D58D, #C58A32)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}
        >
          Stay Connected
        </p>

        <h2
          className="text-2xl sm:text-3xl font-light tracking-[0.1em] uppercase text-[#F5F4F3] mb-3"
          style={{ fontFamily: "var(--font-montserrat)" }}
        >
          Join the Community
        </h2>

        <p
          className="text-[0.85rem] leading-relaxed mb-8"
          style={{ fontFamily: "var(--font-montserrat)", color: "rgba(217,202,184,0.8)" }}
        >
          Receive encouragement, event announcements, new products, and prophetic words
          directly to your inbox.
        </p>

        {status === "success" ? (
          <div
            className="py-4 px-6 rounded-full text-[0.8rem] tracking-[0.1em] font-medium"
            style={{
              background: "rgba(197,138,50,0.15)",
              border: "1px solid rgba(197,138,50,0.4)",
              color: "#F5D58D",
              fontFamily: "var(--font-montserrat)",
            }}
          >
            You&apos;re in! Welcome to the Definitely-Chosen community.
          </div>
        ) : status === "error" ? (
          <p className="text-[0.82rem]" style={{ color: "#f87171", fontFamily: "var(--font-montserrat)" }}>
            Something went wrong. Please try again.
          </p>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
            <label htmlFor="newsletter-email" className="sr-only">
              Email address
            </label>
            <input
              id="newsletter-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your email address"
              required
              className="flex-1 px-5 py-3 rounded-full text-[0.82rem] outline-none focus-visible:ring-2 focus-visible:ring-[#C58A32]"
              style={{
                background: "rgba(255,255,255,0.06)",
                border: "1.5px solid rgba(197,138,50,0.35)",
                color: "#F5F4F3",
                fontFamily: "var(--font-montserrat)",
              }}
            />
            <button
              type="submit"
              className="px-7 py-3 rounded-full font-semibold text-[0.78rem] tracking-[0.12em] uppercase transition-all duration-300 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5D58D]"
              style={{
                fontFamily: "var(--font-montserrat)",
                background: "linear-gradient(135deg, #8B5E1A 0%, #C58A32 40%, #F5D58D 70%, #C58A32 100%)",
                color: "#1a0e00",
                boxShadow: "0 4px 16px rgba(197,138,50,0.35)",
              }}
            >
              Subscribe
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
