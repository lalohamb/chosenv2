import type { Metadata } from "next";
import MinistryClient from "./MinistryClient";

export const metadata: Metadata = {
  title: "The Ministry",
  description:
    "Definitely-Chosen Ministries offers prayer ministry, speaking engagements, custom greeting cards, prayer shawls, altar working, and teaching with Minister LaTonya Taylor.",
  alternates: { canonical: "/ministry" },
  openGraph: { url: "/ministry" },
};

export default function MinistryPage() {
  return <MinistryClient />;
}
