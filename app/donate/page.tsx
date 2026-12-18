"use client";

import { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Heart } from "lucide-react";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/ui/SiteFooter";
import PageShell from "@/components/ui/PageShell";
import SectionHeading from "@/components/ui/SectionHeading";

const PRESETS = [10, 25, 50, 100, 250];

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

function DonateForm() {
  const searchParams = useSearchParams();
  const success = searchParams.get("success") === "1";

  const [selected, setSelected] = useState<number | null>(25);
  const [custom, setCustom] = useState("");
  const [note, setNote] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const effectiveAmount = custom ? parseFloat(custom) : selected;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!effectiveAmount || effectiveAmount < 1) {
      setError("Please enter an amount of at least $1.");
      return;
    }
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/donate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount: Math.round(effectiveAmount * 100), note }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      window.location.href = data.url;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div
        className="flex flex-col items-center text-center py-20 rounded-2xl"
        style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(197,138,50,0.2)" }}
      >
        <div
          className="inline-flex items-center justify-center w-16 h-16 rounded-full mb-5"
          style={{ border: "2px solid #C58A32", background: "rgba(197,138,50,0.1)" }}
        >
          <Heart size={24} color="#F5D58D" />
        </div>
        <h2
          className="text-2xl font-light tracking-[0.1em] uppercase text-[#F5F4F3] mb-3"
          style={{ fontFamily: "var(--font-montserrat)" }}
        >
          Thank You!
        </h2>
        <p
          className="text-[0.88rem] leading-relaxed max-w-md"
          style={{ color: "rgba(217,202,184,0.8)", fontFamily: "var(--font-montserrat)" }}
        >
          Your gift has been received. Minister Taylor is grateful for your generosity
          and your investment in this ministry. You will receive a receipt by email.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8 max-w-lg mx-auto">

      {/* Preset amounts */}
      <div>
        <p style={{ ...labelStyle, marginBottom: "0.8rem" }}>Select an amount</p>
        <div className="grid grid-cols-5 gap-2">
          {PRESETS.map((amt) => (
            <button
              key={amt}
              type="button"
              onClick={() => { setSelected(amt); setCustom(""); }}
              className="py-3 rounded-xl text-[0.78rem] font-semibold tracking-[0.06em] transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5D58D]"
              style={{
                fontFamily: "var(--font-montserrat)",
                background: selected === amt && !custom ? "rgba(197,138,50,0.15)" : "rgba(255,255,255,0.03)",
                border: selected === amt && !custom ? "1.5px solid rgba(197,138,50,0.6)" : "1.5px solid rgba(197,138,50,0.15)",
                color: selected === amt && !custom ? "#F5D58D" : "rgba(217,202,184,0.6)",
              }}
            >
              ${amt}
            </button>
          ))}
        </div>
      </div>

      {/* Custom amount */}
      <div>
        <label htmlFor="custom-amount" style={labelStyle}>Or enter a custom amount</label>
        <div className="relative">
          <span
            className="absolute left-4 top-1/2 -translate-y-1/2 text-[0.82rem]"
            style={{ color: "rgba(197,138,50,0.7)", fontFamily: "var(--font-montserrat)" }}
          >
            $
          </span>
          <input
            id="custom-amount"
            type="number"
            min="1"
            step="1"
            placeholder="Other amount"
            value={custom}
            onChange={(e) => { setCustom(e.target.value); setSelected(null); }}
            style={{ ...inputStyle, paddingLeft: "1.75rem" }}
          />
        </div>
      </div>

      {/* Note */}
      <div>
        <label htmlFor="donate-note" style={labelStyle}>Leave a note (optional)</label>
        <textarea
          id="donate-note"
          rows={3}
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="What is this gift in honor of, or what would you like Minister Taylor to know?"
          style={{ ...inputStyle, resize: "vertical" }}
        />
      </div>

      {error && (
        <p className="text-[0.78rem]" style={{ color: "#f87171", fontFamily: "var(--font-montserrat)" }}>
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={loading || !effectiveAmount}
        className="w-full py-4 rounded-full font-semibold text-[0.82rem] tracking-[0.14em] uppercase transition-all duration-300 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5D58D] disabled:opacity-50 disabled:cursor-not-allowed"
        style={{
          fontFamily: "var(--font-montserrat)",
          background: "linear-gradient(135deg, #8B5E1A 0%, #C58A32 40%, #F5D58D 70%, #C58A32 100%)",
          color: "#1a0e00",
          boxShadow: "0 4px 20px rgba(197,138,50,0.35)",
        }}
      >
        {loading ? "Redirecting…" : `Give ${effectiveAmount ? `$${effectiveAmount}` : ""}`}
      </button>

      <p
        className="text-center text-[0.68rem]"
        style={{ color: "rgba(217,202,184,0.35)", fontFamily: "var(--font-montserrat)" }}
      >
        Secured by Stripe. You will be redirected to complete your gift.
      </p>
    </form>
  );
}

export default function DonatePage() {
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
              Support the Ministry
            </h1>
            <div className="h-[1px] w-14 mb-5" style={{ background: "linear-gradient(90deg, #C58A32, #F5D58D 50%, transparent)" }} />
            <p
              className="text-[0.9rem] leading-relaxed max-w-2xl"
              style={{ color: "rgba(217,202,184,0.85)", fontFamily: "var(--font-montserrat)" }}
            >
              Every gift sown into Definitely-Chosen Ministries helps equip believers,
              fund events, create resources, and send prayer cards to those who need them most.
              Thank you for partnering with this work.
            </p>
          </div>
        </div>

        <div className="max-w-[1200px] mx-auto px-6 lg:px-14 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-16">

            {/* Left — form */}
            <div className="lg:col-span-3">
              <SectionHeading eyebrow="Sow a Seed" title="Make a Donation" />
              <Suspense>
                <DonateForm />
              </Suspense>
            </div>

            {/* Right — why give */}
            <div className="lg:col-span-2 space-y-5">
              <p
                className="text-[0.62rem] tracking-[0.3em] uppercase font-medium"
                style={{ color: "#C58A32", fontFamily: "var(--font-montserrat)" }}
              >
                Where Your Gift Goes
              </p>
              {[
                { icon: "🙏", title: "Prayer Ministry", desc: "Covering individuals, families, and communities through intercession and altar ministry." },
                { icon: "✉️", title: "Prayer Cards & Shawls", desc: "Funding handcrafted, anointed products sent to people in hospitals, grief, and hard seasons." },
                { icon: "🎤", title: "Events & Gatherings", desc: "Making intimate Kingdom gatherings accessible to those who need them most." },
                { icon: "📖", title: "Teaching & Resources", desc: "Creating books, devotionals, and prayer audio to equip believers everywhere." },
              ].map((item) => (
                <div
                  key={item.title}
                  className="flex gap-4 p-5 rounded-xl"
                  style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(197,138,50,0.12)" }}
                >
                  <span className="text-2xl shrink-0" aria-hidden="true">{item.icon}</span>
                  <div>
                    <p
                      className="text-[0.78rem] font-semibold tracking-[0.08em] uppercase text-[#F5F4F3] mb-1"
                      style={{ fontFamily: "var(--font-montserrat)" }}
                    >
                      {item.title}
                    </p>
                    <p
                      className="text-[0.75rem] leading-relaxed"
                      style={{ color: "rgba(217,202,184,0.65)", fontFamily: "var(--font-montserrat)" }}
                    >
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}

              <blockquote
                className="pt-4 text-lg font-light italic leading-relaxed text-[#F5F4F3]"
                style={{ fontFamily: "var(--font-cormorant)", borderTop: "1px solid rgba(197,138,50,0.15)" }}
              >
                &ldquo;Give, and it will be given to you — a good measure, pressed down, shaken together, running over.&rdquo;
                <footer
                  className="mt-2 text-[0.65rem] tracking-[0.2em] uppercase not-italic"
                  style={{ color: "#C58A32", fontFamily: "var(--font-montserrat)" }}
                >
                  Luke 6:38
                </footer>
              </blockquote>
            </div>
          </div>
        </div>
      </PageShell>
      <SiteFooter />
    </>
  );
}
