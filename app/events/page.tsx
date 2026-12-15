"use client";

import { useState } from "react";
import { Calendar, MapPin, Clock, Users } from "lucide-react";
import { events, type MinistryEvent } from "@/data/events";
import type { Metadata } from "next";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/ui/SiteFooter";
import PageShell from "@/components/ui/PageShell";
import SectionHeading from "@/components/ui/SectionHeading";
import NewsletterSignup from "@/components/ui/NewsletterSignup";

export const metadata: Metadata = {
  title: "Events",
  description:
    "Upcoming events from Definitely-Chosen Ministries — intimate gatherings, quarterly meetings, and speaking engagements with Minister LaTonya Taylor.",
  alternates: { canonical: "/events" },
  openGraph: { url: "/events" },
};

const eventsJsonLd = events.map((e) => ({
  "@context": "https://schema.org",
  "@type": "Event",
  name: e.title,
  description: e.description,
  startDate: e.date,
  location: {
    "@type": "Place",
    name: e.location,
    address: { "@type": "PostalAddress", addressLocality: e.location, addressCountry: "US" },
  },
  organizer: { "@type": "Organization", name: "Definitely-Chosen Ministries" },
  isAccessibleForFree: e.isFree,
  ...(e.price ? { offers: { "@type": "Offer", price: e.price, priceCurrency: "USD" } } : {}),
}));

interface RegistrationForm {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  attendees: number;
  dietaryNeeds: string;
  prayerRequest: string;
}

const emptyForm: RegistrationForm = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  attendees: 1,
  dietaryNeeds: "",
  prayerRequest: "",
};

function EventCard({
  event,
  onRegister,
}: {
  event: MinistryEvent;
  onRegister: (e: MinistryEvent) => void;
}) {
  const dateObj = new Date(event.date + "T12:00:00");
  const formatted = dateObj.toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div
      className="rounded-2xl overflow-hidden"
      style={{
        background: "rgba(255,255,255,0.03)",
        border: "1px solid rgba(197,138,50,0.2)",
      }}
    >
      {/* Header band */}
      <div
        className="px-6 py-4"
        style={{
          background: "linear-gradient(135deg, #41204F 0%, #652A75 100%)",
          borderBottom: "1px solid rgba(197,138,50,0.2)",
        }}
      >
        <p
          className="text-[0.6rem] tracking-[0.3em] uppercase font-medium mb-1"
          style={{ color: "rgba(245,213,141,0.8)", fontFamily: "var(--font-montserrat)" }}
        >
          {event.isFree ? "Free Event" : event.price === 0 ? "Free Event" : `$${event.price}`}
        </p>
        <h3
          className="text-xl font-light tracking-[0.08em] uppercase text-[#F5F4F3]"
          style={{ fontFamily: "var(--font-montserrat)" }}
        >
          {event.title}
        </h3>
        {event.subtitle && (
          <p
            className="text-[0.78rem] mt-1"
            style={{ color: "rgba(245,244,243,0.7)", fontFamily: "var(--font-montserrat)" }}
          >
            {event.subtitle}
          </p>
        )}
      </div>

      <div className="p-6">
        <div className="space-y-3 mb-5">
          <div className="flex items-start gap-3">
            <Calendar size={14} color="#C58A32" className="mt-0.5 shrink-0" aria-hidden="true" />
            <span
              className="text-[0.82rem]"
              style={{ color: "rgba(217,202,184,0.85)", fontFamily: "var(--font-montserrat)" }}
            >
              {formatted}
            </span>
          </div>
          <div className="flex items-start gap-3">
            <Clock size={14} color="#C58A32" className="mt-0.5 shrink-0" aria-hidden="true" />
            <span
              className="text-[0.82rem]"
              style={{ color: "rgba(217,202,184,0.85)", fontFamily: "var(--font-montserrat)" }}
            >
              {event.time}
            </span>
          </div>
          <div className="flex items-start gap-3">
            <MapPin size={14} color="#C58A32" className="mt-0.5 shrink-0" aria-hidden="true" />
            <span
              className="text-[0.82rem]"
              style={{ color: "rgba(217,202,184,0.85)", fontFamily: "var(--font-montserrat)" }}
            >
              {event.location}
            </span>
          </div>
          <div className="flex items-start gap-3">
            <Users size={14} color="#C58A32" className="mt-0.5 shrink-0" aria-hidden="true" />
            <span
              className="text-[0.82rem]"
              style={{ color: "rgba(217,202,184,0.85)", fontFamily: "var(--font-montserrat)" }}
            >
              Limited to {event.capacity} attendees
            </span>
          </div>
        </div>

        <p
          className="text-[0.82rem] leading-relaxed mb-6"
          style={{ color: "rgba(217,202,184,0.7)", fontFamily: "var(--font-montserrat)" }}
        >
          {event.description}
        </p>

        <button
          onClick={() => onRegister(event)}
          className="w-full py-3.5 rounded-full font-semibold text-[0.78rem] tracking-[0.12em] uppercase transition-all duration-300 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5D58D]"
          style={{
            fontFamily: "var(--font-montserrat)",
            background: "linear-gradient(135deg, #8B5E1A 0%, #C58A32 40%, #F5D58D 70%, #C58A32 100%)",
            color: "#1a0e00",
            boxShadow: "0 4px 16px rgba(197,138,50,0.3)",
          }}
        >
          Register Now
        </button>
      </div>
    </div>
  );
}

function RegistrationModal({
  event,
  onClose,
}: {
  event: MinistryEvent;
  onClose: () => void;
}) {
  const [form, setForm] = useState<RegistrationForm>(emptyForm);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const value = e.target.name === "attendees" ? Number(e.target.value) : e.target.value;
    setForm((prev) => ({ ...prev, [e.target.name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    try {
      const res = await fetch("/api/events/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          eventId: event.id,
          firstName: form.firstName,
          lastName: form.lastName,
          email: form.email,
          phone: form.phone,
          attendees: form.attendees,
          dietaryNeeds: form.dietaryNeeds,
          prayerRequest: form.prayerRequest,
        }),
      });
      if (!res.ok) throw new Error("Submission failed");
      setSubmitted(true);
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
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

  const labelStyle = {
    display: "block",
    fontSize: "0.65rem",
    letterSpacing: "0.2em",
    textTransform: "uppercase" as const,
    color: "rgba(217,202,184,0.7)",
    fontFamily: "var(--font-montserrat)",
    marginBottom: "0.4rem",
    fontWeight: 500,
  };

  return (
    <>
      <div
        className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-4"
        role="dialog"
        aria-modal="true"
        aria-label={`Register for ${event.title}`}
      >
        <div
          className="w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-2xl"
          style={{
            background: "linear-gradient(160deg, #141016 0%, #08080B 100%)",
            border: "1px solid rgba(197,138,50,0.25)",
          }}
        >
          <div
            className="px-6 py-5 flex items-center justify-between sticky top-0"
            style={{
              background: "linear-gradient(135deg, #41204F, #652A75)",
              borderBottom: "1px solid rgba(197,138,50,0.2)",
            }}
          >
            <div>
              <p
                className="text-[0.6rem] tracking-[0.3em] uppercase"
                style={{ color: "rgba(245,213,141,0.8)", fontFamily: "var(--font-montserrat)" }}
              >
                Event Registration
              </p>
              <h2
                className="text-lg font-light tracking-[0.08em] uppercase text-[#F5F4F3]"
                style={{ fontFamily: "var(--font-montserrat)" }}
              >
                {event.title}
              </h2>
            </div>
            <button
              onClick={onClose}
              aria-label="Close registration"
              className="p-1 text-[#D9CAB8] hover:text-[#F5D58D] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C58A32] rounded"
            >
              ✕
            </button>
          </div>

          <div className="p-6">
            {submitted ? (
              <div className="text-center py-8">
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
                  You&apos;re Registered!
                </h3>
                <p
                  className="text-[0.82rem] leading-relaxed"
                  style={{ color: "rgba(217,202,184,0.8)", fontFamily: "var(--font-montserrat)" }}
                >
                  A confirmation will be sent to {form.email}. We look forward to seeing you at{" "}
                  <strong style={{ color: "#F5D58D" }}>{event.title}</strong>.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="firstName" style={labelStyle}>First Name</label>
                    <input id="firstName" name="firstName" required value={form.firstName} onChange={handleChange} style={inputStyle} />
                  </div>
                  <div>
                    <label htmlFor="lastName" style={labelStyle}>Last Name</label>
                    <input id="lastName" name="lastName" required value={form.lastName} onChange={handleChange} style={inputStyle} />
                  </div>
                </div>
                <div>
                  <label htmlFor="reg-email" style={labelStyle}>Email Address</label>
                  <input id="reg-email" name="email" type="email" required value={form.email} onChange={handleChange} style={inputStyle} />
                </div>
                <div>
                  <label htmlFor="phone" style={labelStyle}>Phone Number</label>
                  <input id="phone" name="phone" type="tel" value={form.phone} onChange={handleChange} style={inputStyle} />
                </div>
                <div>
                  <label htmlFor="attendees" style={labelStyle}>Number of Attendees</label>
                  <select id="attendees" name="attendees" value={form.attendees} onChange={handleChange} style={inputStyle}>
                    {[1, 2, 3, 4, 5].map((n) => (
                      <option key={n} value={n} style={{ background: "#141016" }}>{n}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="dietaryNeeds" style={labelStyle}>Dietary Needs (optional)</label>
                  <input id="dietaryNeeds" name="dietaryNeeds" value={form.dietaryNeeds} onChange={handleChange} style={inputStyle} placeholder="e.g. vegetarian, allergies" />
                </div>
                <div>
                  <label htmlFor="prayerRequest" style={labelStyle}>Prayer Request (optional)</label>
                  <textarea
                    id="prayerRequest"
                    name="prayerRequest"
                    value={form.prayerRequest}
                    onChange={handleChange}
                    rows={3}
                    style={{ ...inputStyle, resize: "vertical" }}
                    placeholder="Share what you are believing God for…"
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
                  className="w-full py-3.5 rounded-full font-semibold text-[0.78rem] tracking-[0.12em] uppercase transition-all duration-300 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5D58D] mt-2 disabled:opacity-50 disabled:cursor-not-allowed"
                  style={{
                    fontFamily: "var(--font-montserrat)",
                    background: "linear-gradient(135deg, #8B5E1A 0%, #C58A32 40%, #F5D58D 70%, #C58A32 100%)",
                    color: "#1a0e00",
                    boxShadow: "0 4px 16px rgba(197,138,50,0.3)",
                  }}
                >
                  {submitting ? "Submitting…" : "Complete Registration"}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

export default function EventsPage() {
  const [selectedEvent, setSelectedEvent] = useState<MinistryEvent | null>(null);

  return (
    <>
      <SiteHeader />
      <PageShell>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(eventsJsonLd) }} />
        <div className="max-w-[1200px] mx-auto px-6 lg:px-14 py-16">
          <SectionHeading
            eyebrow="Definitely-Chosen Ministries"
            title="Events"
            subtitle="Intimate gatherings designed to pour into you, meet you where you are, and help you move from your hard place into your purpose."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {events.map((event) => (
              <EventCard key={event.id} event={event} onRegister={setSelectedEvent} />
            ))}
          </div>

          {/* Invite section */}
          <div
            className="mt-14 p-8 rounded-2xl text-center"
            style={{
              background: "linear-gradient(135deg, rgba(65,32,79,0.4) 0%, rgba(101,42,117,0.2) 100%)",
              border: "1px solid rgba(197,138,50,0.2)",
            }}
          >
            <p
              className="text-[0.65rem] tracking-[0.3em] uppercase mb-3 font-medium"
              style={{ color: "#C58A32", fontFamily: "var(--font-montserrat)" }}
            >
              Invite Minister Taylor
            </p>
            <h3
              className="text-2xl font-light tracking-[0.08em] uppercase text-[#F5F4F3] mb-3"
              style={{ fontFamily: "var(--font-montserrat)" }}
            >
              Book a Speaking Engagement
            </h3>
            <p
              className="text-[0.85rem] leading-relaxed max-w-lg mx-auto mb-6"
              style={{ color: "rgba(217,202,184,0.8)", fontFamily: "var(--font-montserrat)" }}
            >
              Minister LaTonya Taylor is available for speaking engagements, altar ministry,
              prayer events, and conferences. Reach out to discuss availability.
            </p>
            <a
              href="/contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-semibold text-[0.78rem] tracking-[0.12em] uppercase transition-all duration-300 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5D58D]"
              style={{
                fontFamily: "var(--font-montserrat)",
                background: "linear-gradient(135deg, #8B5E1A 0%, #C58A32 40%, #F5D58D 70%, #C58A32 100%)",
                color: "#1a0e00",
                boxShadow: "0 4px 16px rgba(197,138,50,0.3)",
              }}
            >
              Get in Touch
            </a>
          </div>
        </div>

        <NewsletterSignup />
      </PageShell>
      <SiteFooter />

      {selectedEvent && (
        <RegistrationModal event={selectedEvent} onClose={() => setSelectedEvent(null)} />
      )}
    </>
  );
}
