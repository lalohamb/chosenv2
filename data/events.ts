export interface MinistryEvent {
  id: string;
  title: string;
  subtitle?: string;
  date: string;
  time: string;
  location: string;
  address: string;
  description: string;
  isFree: boolean;
  price?: number;
  capacity: number;
  stripePriceId?: string;
}

export const events: MinistryEvent[] = [
  {
    id: "moving-from-hard-place-2025",
    title: "Moving From a Hard Place",
    subtitle: "A Two-Day Gathering",
    date: "2025-11-20",
    time: "6:00 PM – 9:00 PM (Day 1) · 10:00 AM – 2:00 PM (Day 2)",
    location: "Hammond, IN",
    address: "Location provided upon registration",
    description:
      "A two-day intimate gathering where Minister LaTonya Taylor pours into you, hears where you are stuck, and helps you move out of that hard place into your God-given purpose. Day 1 is a worship and word evening. Day 2 includes a full meal and altar ministry.",
    isFree: true,
    capacity: 50,
  },
  {
    id: "quarterly-gathering-q1-2026",
    title: "Moving From a Hard Place — Q1",
    subtitle: "Quarterly Gathering",
    date: "2026-03-01",
    time: "11:00 AM – 3:00 PM",
    location: "Joliet / Orland Park Area, IL",
    address: "Hotel conference room — address provided upon registration",
    description:
      "The first quarterly gathering of 2026. An intimate setting of no more than 25 people. Come ready to be poured into, to share, and to leave activated in your purpose.",
    isFree: false,
    // price TBD — awaiting BD-009 owner decision on paid event registration
    capacity: 25,
    stripePriceId: "price_event_q1_2026",
  },
];
