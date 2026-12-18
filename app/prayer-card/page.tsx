"use client";

import { useState } from "react";
import { Mail, MessageSquare, Send } from "lucide-react";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/ui/SiteFooter";
import PageShell from "@/components/ui/PageShell";
import SectionHeading from "@/components/ui/SectionHeading";
import NewsletterSignup from "@/components/ui/NewsletterSignup";

type DeliveryMethod = "email" | "sms" | "mail";

interface FormState {
  senderName: string;
  senderEmail: string;
  senderPhone: string;
  recipientName: string;
  relationship: string;
  recipientEmail: string;
  recipientPhone: string;
  recipientAddress: string;
  recipientCity: string;
  recipientState: string;
  recipientZip: string;
  occasion: string;
  whatTheyMeanToYou: string;
  prayerFocus: string;
  messageTheme: string;
  personalMessage: string;
  specialInstructions: string;
}

const empty: FormState = {
  senderName: "", senderEmail: "", senderPhone: "",
  recipientName: "", relationship: "",
  recipientEmail: "", recipientPhone: "",
  recipientAddress: "", recipientCity: "", recipientState: "", recipientZip: "",
  occasion: "", whatTheyMeanToYou: "",
  prayerFocus: "", messageTheme: "", personalMessage: "", specialInstructions: "",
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

const deliveryOptions: { method: DeliveryMethod; icon: React.ReactNode; label: string; desc: string }[] = [
  { method: "email", icon: <Mail size={18} />, label: "Email", desc: "Sent directly to their inbox" },
  { method: "sms",   icon: <MessageSquare size={18} />, label: "Text / SMS", desc: "Sent to their phone number" },
  { method: "mail",  icon: <Send size={18} />, label: "Mailed Letter", desc: "A physical card sent by post" },
];

export default function PrayerCardPage() {
  const [delivery, setDelivery] = useState<DeliveryMethod>("email");
  const [form, setForm] = useState<FormState>(empty);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    try {
      const payload: Record<string, string | undefined> = {
        deliveryMethod: delivery,
        senderName: form.senderName,
        senderEmail: form.senderEmail,
        senderPhone: form.senderPhone || undefined,
        recipientName: form.recipientName,
        relationship: form.relationship,
        prayerFocus: form.prayerFocus,
        personalMessage: form.personalMessage || undefined,
        occasion: form.occasion || undefined,
        whatTheyMeanToYou: form.whatTheyMeanToYou || undefined,
        messageTheme: form.messageTheme || undefined,
        specialInstructions: form.specialInstructions || undefined,
      };
      if (delivery === "email") payload.recipientEmail = form.recipientEmail;
      if (delivery === "sms")   payload.recipientPhone = form.recipientPhone;
      if (delivery === "mail") {
        payload.recipientAddress = form.recipientAddress;
        payload.recipientCity    = form.recipientCity;
        payload.recipientState   = form.recipientState;
        payload.recipientZip     = form.recipientZip;
      }

      const res = await fetch("/api/prayer-card", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error();
      setSubmitted(true);
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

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
              Send a Prayer Card
            </h1>
            <div className="h-[1px] w-14 mb-5" style={{ background: "linear-gradient(90deg, #C58A32, #F5D58D 50%, transparent)" }} />
            <p
              className="text-[0.9rem] leading-relaxed max-w-2xl"
              style={{ color: "rgba(217,202,184,0.85)", fontFamily: "var(--font-montserrat)" }}
            >
              Know someone who needs prayer? Minister LaTonya Taylor will personally write and
              send a prayer card on their behalf — by email, text, or a physical letter in the mail.
            </p>
          </div>
        </div>

        <div className="max-w-[800px] mx-auto px-6 lg:px-14 py-16">
          <SectionHeading
            eyebrow="For Someone You Love"
            title="Request a Prayer Card"
            subtitle="Fill out the form below. Every card is written and prayed over personally by Minister Taylor."
          />

          {submitted ? (
            <div
              className="flex flex-col items-center text-center py-16 rounded-2xl"
              style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(197,138,50,0.2)" }}
            >
              <div
                className="inline-flex items-center justify-center w-16 h-16 rounded-full mb-5"
                style={{ border: "2px solid #C58A32", background: "rgba(197,138,50,0.1)" }}
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M4 12 L10 18 L20 6" stroke="#F5D58D" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <h2
                className="text-2xl font-light tracking-[0.1em] uppercase text-[#F5F4F3] mb-3"
                style={{ fontFamily: "var(--font-montserrat)" }}
              >
                Request Received
              </h2>
              <p
                className="text-[0.88rem] leading-relaxed max-w-md"
                style={{ color: "rgba(217,202,184,0.8)", fontFamily: "var(--font-montserrat)" }}
              >
                Minister Taylor will prepare and send the prayer card for{" "}
                <strong style={{ color: "#F5D58D" }}>{form.recipientName}</strong> within 2–3 business days.
                A confirmation has been sent to <strong style={{ color: "#F5D58D" }}>{form.senderEmail}</strong>.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-8">

              {/* Delivery method */}
              <div>
                <p style={{ ...labelStyle, marginBottom: "0.8rem" }}>How should it be delivered?</p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {deliveryOptions.map(({ method, icon, label, desc }) => (
                    <button
                      key={method}
                      type="button"
                      onClick={() => setDelivery(method)}
                      className="flex flex-col items-center gap-2 p-5 rounded-2xl text-center transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5D58D]"
                      style={{
                        background: delivery === method ? "rgba(197,138,50,0.12)" : "rgba(255,255,255,0.03)",
                        border: delivery === method ? "1.5px solid rgba(197,138,50,0.6)" : "1.5px solid rgba(197,138,50,0.15)",
                        color: delivery === method ? "#F5D58D" : "rgba(217,202,184,0.6)",
                      }}
                    >
                      <span style={{ color: delivery === method ? "#F5D58D" : "rgba(197,138,50,0.5)" }}>{icon}</span>
                      <span
                        className="text-[0.78rem] font-semibold tracking-[0.1em] uppercase"
                        style={{ fontFamily: "var(--font-montserrat)", color: delivery === method ? "#F5F4F3" : "rgba(245,244,243,0.6)" }}
                      >
                        {label}
                      </span>
                      <span
                        className="text-[0.7rem]"
                        style={{ fontFamily: "var(--font-montserrat)", color: "rgba(217,202,184,0.5)" }}
                      >
                        {desc}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Sender info */}
              <div
                className="p-6 rounded-2xl space-y-4"
                style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(197,138,50,0.15)" }}
              >
                <p
                  className="text-[0.62rem] tracking-[0.25em] uppercase font-medium"
                  style={{ color: "#C58A32", fontFamily: "var(--font-montserrat)" }}
                >
                  Your Information
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="senderName" style={labelStyle}>Your Name</label>
                    <input id="senderName" name="senderName" required value={form.senderName} onChange={handleChange} style={inputStyle} />
                  </div>
                  <div>
                    <label htmlFor="senderEmail" style={labelStyle}>Your Email</label>
                    <input id="senderEmail" name="senderEmail" type="email" required value={form.senderEmail} onChange={handleChange} style={inputStyle} />
                  </div>
                </div>
                <div>
                  <label htmlFor="senderPhone" style={labelStyle}>Your Phone (optional)</label>
                  <input id="senderPhone" name="senderPhone" type="tel" value={form.senderPhone} onChange={handleChange} style={inputStyle} />
                </div>
              </div>

              {/* Recipient info */}
              <div
                className="p-6 rounded-2xl space-y-4"
                style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(197,138,50,0.15)" }}
              >
                <p
                  className="text-[0.62rem] tracking-[0.25em] uppercase font-medium"
                  style={{ color: "#C58A32", fontFamily: "var(--font-montserrat)" }}
                >
                  Recipient Information
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="recipientName" style={labelStyle}>Their Name</label>
                    <input id="recipientName" name="recipientName" required value={form.recipientName} onChange={handleChange} style={inputStyle} />
                  </div>
                  <div>
                    <label htmlFor="relationship" style={labelStyle}>Your Relationship to Them</label>
                    <input id="relationship" name="relationship" required value={form.relationship} onChange={handleChange} style={inputStyle} placeholder="e.g. mother, friend, coworker" />
                  </div>
                </div>

                {/* Conditional delivery fields */}
                {delivery === "email" && (
                  <div>
                    <label htmlFor="recipientEmail" style={labelStyle}>Their Email Address</label>
                    <input id="recipientEmail" name="recipientEmail" type="email" required value={form.recipientEmail} onChange={handleChange} style={inputStyle} />
                  </div>
                )}

                {delivery === "sms" && (
                  <div>
                    <label htmlFor="recipientPhone" style={labelStyle}>Their Phone Number</label>
                    <input id="recipientPhone" name="recipientPhone" type="tel" required value={form.recipientPhone} onChange={handleChange} style={inputStyle} placeholder="(555) 000-0000" />
                  </div>
                )}

                {delivery === "mail" && (
                  <div className="space-y-4">
                    <div>
                      <label htmlFor="recipientAddress" style={labelStyle}>Street Address</label>
                      <input id="recipientAddress" name="recipientAddress" required value={form.recipientAddress} onChange={handleChange} style={inputStyle} placeholder="123 Main St" />
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                      <div className="col-span-2 sm:col-span-1">
                        <label htmlFor="recipientCity" style={labelStyle}>City</label>
                        <input id="recipientCity" name="recipientCity" required value={form.recipientCity} onChange={handleChange} style={inputStyle} />
                      </div>
                      <div>
                        <label htmlFor="recipientState" style={labelStyle}>State</label>
                        <input id="recipientState" name="recipientState" required value={form.recipientState} onChange={handleChange} style={inputStyle} placeholder="IL" />
                      </div>
                      <div>
                        <label htmlFor="recipientZip" style={labelStyle}>ZIP Code</label>
                        <input id="recipientZip" name="recipientZip" required value={form.recipientZip} onChange={handleChange} style={inputStyle} placeholder="60601" />
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Prayer details */}
              <div
                className="p-6 rounded-2xl space-y-4"
                style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(197,138,50,0.15)" }}
              >
                <p
                  className="text-[0.62rem] tracking-[0.25em] uppercase font-medium"
                  style={{ color: "#C58A32", fontFamily: "var(--font-montserrat)" }}
                >
                  The Prayer
                </p>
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
                    placeholder="Share who they are to you and what you want them to feel when they receive this prayer…"
                  />
                </div>
                <div>
                  <label htmlFor="prayerFocus" style={labelStyle}>What do you want Minister Taylor to pray over them for?</label>
                  <textarea
                    id="prayerFocus"
                    name="prayerFocus"
                    required
                    rows={4}
                    value={form.prayerFocus}
                    onChange={handleChange}
                    style={{ ...inputStyle, resize: "vertical" }}
                    placeholder="Share what they are going through, what they need, or what you are believing God for on their behalf…"
                  />
                </div>
                <div>
                  <label htmlFor="messageTheme" style={labelStyle}>Message Theme or Scripture (optional)</label>
                  <input
                    id="messageTheme"
                    name="messageTheme"
                    value={form.messageTheme}
                    onChange={handleChange}
                    style={inputStyle}
                    placeholder="e.g. strength, healing, identity, Jeremiah 29:11"
                  />
                </div>
                <div>
                  <label htmlFor="personalMessage" style={labelStyle}>Personal message to include (optional)</label>
                  <textarea
                    id="personalMessage"
                    name="personalMessage"
                    rows={3}
                    value={form.personalMessage}
                    onChange={handleChange}
                    style={{ ...inputStyle, resize: "vertical" }}
                    placeholder="A note from you that will be included with the prayer card…"
                  />
                </div>
                <div>
                  <label htmlFor="specialInstructions" style={labelStyle}>Special Instructions (optional)</label>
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
              </div>

              {error && (
                <p className="text-[0.78rem]" style={{ color: "#f87171", fontFamily: "var(--font-montserrat)" }}>
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-4 rounded-full font-semibold text-[0.82rem] tracking-[0.14em] uppercase transition-all duration-300 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5D58D] disabled:opacity-50 disabled:cursor-not-allowed"
                style={{
                  fontFamily: "var(--font-montserrat)",
                  background: "linear-gradient(135deg, #8B5E1A 0%, #C58A32 40%, #F5D58D 70%, #C58A32 100%)",
                  color: "#1a0e00",
                  boxShadow: "0 4px 20px rgba(197,138,50,0.35)",
                }}
              >
                {submitting ? "Submitting…" : "Send the Prayer Card"}
              </button>
            </form>
          )}
        </div>

        <NewsletterSignup />
      </PageShell>
      <SiteFooter />
    </>
  );
}
