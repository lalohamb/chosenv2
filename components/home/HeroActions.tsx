"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Calendar } from "lucide-react";

export default function HeroActions() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 1.15, ease: "easeOut" }}
      className="flex flex-wrap items-center gap-4 mt-8 lg:mt-10"
    >
      {/* Primary — Explore the Ministry */}
      <Link
        href="/ministry"
        className="group relative inline-flex items-center gap-3 px-7 py-3.5 rounded-full font-semibold text-[0.78rem] tracking-[0.12em] uppercase transition-all duration-300 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5D58D] focus-visible:ring-offset-2 focus-visible:ring-offset-transparent"
        style={{
          fontFamily: "var(--font-montserrat)",
          background:
            "linear-gradient(135deg, #8B5E1A 0%, #C58A32 30%, #F5D58D 55%, #E4B45E 75%, #C58A32 100%)",
          color: "#1a0e00",
          boxShadow:
            "0 4px 20px rgba(197,138,50,0.4), 0 1px 0 rgba(245,213,141,0.6) inset, 0 -1px 0 rgba(100,60,10,0.4) inset",
        }}
      >
        <span>Explore the Ministry</span>
        <ArrowRight
          size={15}
          className="transition-transform duration-300 group-hover:translate-x-1"
          aria-hidden="true"
        />
        {/* Shimmer overlay */}
        <span
          className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
          style={{
            background:
              "linear-gradient(105deg, transparent 30%, rgba(255,255,255,0.18) 50%, transparent 70%)",
          }}
        />
      </Link>

      {/* Secondary — Upcoming Events */}
      <Link
        href="/events"
        className="group inline-flex items-center gap-3 px-7 py-3.5 rounded-full font-medium text-[0.78rem] tracking-[0.12em] uppercase transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5F4F3] focus-visible:ring-offset-2 focus-visible:ring-offset-transparent"
        style={{
          fontFamily: "var(--font-montserrat)",
          color: "#F5F4F3",
          border: "1.5px solid rgba(245,244,243,0.55)",
          background: "rgba(255,255,255,0.04)",
        }}
      >
        <Calendar
          size={15}
          className="opacity-80"
          aria-hidden="true"
        />
        <span>Upcoming Events</span>
      </Link>
    </motion.div>
  );
}
