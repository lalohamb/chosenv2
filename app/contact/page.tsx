"use client";

import { useState } from "react";
import { Phone, Mail, MapPin } from "lucide-react";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/ui/SiteFooter";
import PageShell from "@/components/ui/PageShell";
import SectionHeading from "@/components/ui/SectionHeading";

export const metadata = {
  title: "Contact Us",
  description: "Contact Definitely-Chosen Ministries — reach out for prayer, orders, speaking engagements, or greeting card requests.",
  alternates: { canonical: "/contact" },
  openGraph: { url: "/contact" },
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

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", subject: "", message: "" });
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
      // Route prayer requests and speaking inquiries to dedicated endpoints
      const endpoint =
        form.subject === "Prayer Request"
          ? "/api/prayer"
          : form.subject === "Book a Speaking Engagement"
          ? "/api/speaking"
          : "/api/contact";

      const payload =
        form.subject === "Prayer Request"
          ? { name: form.name, email: form.email, phone: form.phone, request: form.message }
          : form.subject === "Book a Speaking Engagement"
          ? { name: form.name, email: form.email, phone: form.phone, message: form.message }
          : form;

      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error("Submission failed");
      setSubmitted(true);
    } catch {
      setError("Something went wrong. Please try again or call us directly.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <SiteHeader />
      <PageShell>
        <div className="max-w-[1100px] mx-auto px-6 lg:px-14 py-16">
          <SectionHeading
            eyebrow="Reach Out"
            title="Contact Us"
            subtitle="Whether you have a question about an order, want to book Minister Taylor, or just need prayer — we want to hear from you."
          />

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
            {/* Contact info */}
            <div className="lg:col-span-2 space-y-6">
              {[
                { icon: <Phone size={16} color="#F5D58D" />, label: "Phone", value: "(815) 579-0015", href: "tel:8155790015" },
                { icon: <Mail size={16} color="#F5D58D" />, label: "Email", value: "Send a message using the form", href: null },
                { icon: <MapPin size={16} color="#F5D58D" />, label: "Location", value: "Chicago Area, Illinois", href: null },
              ].map(({ icon, label, value, href }) => (
                <div key={label} className="flex gap-4">
                  <div
                    className="flex items-center justify-center w-10 h-10 rounded-full shrink-0 mt-0.5"
                    style={{ border: "1px solid rgba(197,138,50,0.4)", background: "rgba(197,138,50,0.08)" }}
                  >
                    {icon}
                  </div>
                  <div>
                    <p
                      className="text-[0.6rem] tracking-[0.25em] uppercase font-medium mb-1"
                      style={{ color: "#C58A32", fontFamily: "var(--font-montserrat)" }}
                    >
                      {label}
                    </p>
                    {href ? (
                      <a
                        href={href}
                        className="text-[0.85rem] hover:text-[#F5D58D] transition-colors"
                        style={{ color: "rgba(217,202,184,0.85)", fontFamily: "var(--font-montserrat)" }}
                      >
                        {value}
                      </a>
                    ) : (
                      <p
                        className="text-[0.85rem]"
                        style={{ color: "rgba(217,202,184,0.85)", fontFamily: "var(--font-montserrat)" }}
                      >
                        {value}
                      </p>
                    )}
                  </div>
                </div>
              ))}

              {/* Social */}
              <div
                className="p-5 rounded-xl mt-4"
                style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(197,138,50,0.15)" }}
              >
                <p
                  className="text-[0.6rem] tracking-[0.25em] uppercase font-medium mb-3"
                  style={{ color: "#C58A32", fontFamily: "var(--font-montserrat)" }}
                >
                  Follow Along
                </p>
                <div className="space-y-2">
                  {[
                    { platform: "Instagram", handle: "@definitelychosen", href: "https://www.instagram.com/definitelychosen" },
                    { platform: "Facebook", handle: "Definitely Chosen", href: "https://www.facebook.com/definitelychosen" },
                  ].map(({ platform, handle, href }) => (
                    <a
                      key={platform}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between py-2 hover:text-[#F5D58D] transition-colors"
                      style={{ color: "rgba(217,202,184,0.8)", fontFamily: "var(--font-montserrat)", borderBottom: "1px solid rgba(197,138,50,0.08)" }}
                    >
                      <span className="text-[0.78rem]">{platform}</span>
                      <span className="text-[0.75rem]" style={{ color: "#C58A32" }}>{handle}</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Form */}
            <div
              className="lg:col-span-3 rounded-2xl overflow-hidden"
              style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(197,138,50,0.2)" }}
            >
              <div
                className="px-6 py-4"
                style={{ background: "linear-gradient(135deg, #41204F, #652A75)", borderBottom: "1px solid rgba(197,138,50,0.15)" }}
              >
                <p
                  className="text-[0.7rem] tracking-[0.2em] uppercase text-[rgba(245,213,141,0.8)]"
                  style={{ fontFamily: "var(--font-montserrat)" }}
                >
                  Send a Message
                </p>
              </div>

              <div className="p-6">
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
                      Message Sent!
                    </h3>
                    <p
                      className="text-[0.85rem] leading-relaxed"
                      style={{ color: "rgba(217,202,184,0.8)", fontFamily: "var(--font-montserrat)" }}
                    >
                      Thank you for reaching out. We will be in touch at{" "}
                      <strong style={{ color: "#F5D58D" }}>{form.email}</strong> shortly.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="name" style={labelStyle}>Full Name</label>
                        <input id="name" name="name" required value={form.name} onChange={handleChange} style={inputStyle} />
                      </div>
                      <div>
                        <label htmlFor="contact-email" style={labelStyle}>Email</label>
                        <input id="contact-email" name="email" type="email" required value={form.email} onChange={handleChange} style={inputStyle} />
                      </div>
                    </div>
                    <div>
                      <label htmlFor="contact-phone" style={labelStyle}>Phone (optional)</label>
                      <input id="contact-phone" name="phone" type="tel" value={form.phone} onChange={handleChange} style={inputStyle} />
                    </div>
                    <div>
                      <label htmlFor="subject" style={labelStyle}>Subject</label>
                      <select id="subject" name="subject" required value={form.subject} onChange={handleChange} style={inputStyle}>
                        <option value="" style={{ background: "#141016" }}>Select a subject…</option>
                        {["General Inquiry", "Order Question", "Book a Speaking Engagement", "Prayer Request", "Greeting Card Request", "Partnership / Collaboration", "Other"].map((s) => (
                          <option key={s} value={s} style={{ background: "#141016" }}>{s}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="message" style={labelStyle}>Message</label>
                      <textarea
                        id="message"
                        name="message"
                        required
                        rows={5}
                        value={form.message}
                        onChange={handleChange}
                        style={{ ...inputStyle, resize: "vertical" }}
                        placeholder="How can we help you?"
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
                      className="w-full py-3.5 rounded-full font-semibold text-[0.78rem] tracking-[0.12em] uppercase transition-all duration-300 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5D58D] disabled:opacity-50 disabled:cursor-not-allowed"
                      style={{
                        fontFamily: "var(--font-montserrat)",
                        background: "linear-gradient(135deg, #8B5E1A 0%, #C58A32 40%, #F5D58D 70%, #C58A32 100%)",
                        color: "#1a0e00",
                        boxShadow: "0 4px 16px rgba(197,138,50,0.3)",
                      }}
                    >
                      {submitting ? "Sending…" : "Send Message"}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </PageShell>
      <SiteFooter />
    </>
  );
}
