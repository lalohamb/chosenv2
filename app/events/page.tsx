import type { Metadata } from "next";
import { events } from "@/data/events";
import EventsClient from "./EventsClient";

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

export default function EventsPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(eventsJsonLd) }} />
      <EventsClient />
    </>
  );
}
