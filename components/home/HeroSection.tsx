"use client";

import { motion } from "framer-motion";
import MinistryPillars from "./MinistryPillars";
import HeroActions from "./HeroActions";
import DecorativeWaves from "./DecorativeWaves";
import HeroAmbientLife from "./HeroAmbientLife";

export default function HeroSection() {
  return (
    <section
      aria-label="Hero — Definitely-Chosen Ministries"
      className="relative min-h-[100svh] flex flex-col overflow-hidden"
      style={{ backgroundColor: "#08080B" }}
    >
      {/* ── Background artwork with gradient overlay + breathe animation ── */}
      <div
        aria-hidden="true"
        className="hero-bg-breathe absolute inset-0 z-0"
        style={{
          backgroundImage: `linear-gradient(90deg, rgba(8,7,15,0.92) 0%, rgba(8,7,15,0.65) 35%, transparent 75%), url('/images/definitely-chosen-hero.png')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      />

      {/* ── Vertical fade: top header area + bottom into waves ── */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-[1] pointer-events-none"
        style={{
          background:
            "linear-gradient(180deg, rgba(8,7,15,0.30) 0%, transparent 18%, transparent 68%, rgba(8,7,15,0.60) 100%)",
        }}
      />

      {/* ── Ambient life — petals, clouds, grass, light rays ── */}
      <HeroAmbientLife />

      {/* ── Main content ── */}
      <div className="relative z-10 flex-1 flex flex-col justify-center max-w-[1648px] mx-auto w-full px-6 sm:px-10 lg:px-14 xl:px-20 pt-28 pb-36 lg:pt-32 lg:pb-44">
        {/* Left content column */}
        <div className="w-full lg:max-w-[52%] xl:max-w-[48%]">

          {/* Minister identification */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="text-[0.65rem] sm:text-[0.7rem] font-medium tracking-[0.35em] uppercase mb-4"
            style={{
              fontFamily: "var(--font-montserrat)",
              background: "linear-gradient(90deg, #F5D58D, #C58A32)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Minister LaTonya Taylor
          </motion.p>

          {/* Primary heading */}
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45, ease: "easeOut" }}
            className="leading-[0.92] tracking-[0.12em] uppercase font-light mb-5"
            style={{
              fontFamily: "var(--font-montserrat)",
              fontSize: "clamp(3.8rem, 7.5vw, 6.5rem)",
              color: "#F5F4F3",
              textShadow: "0 2px 40px rgba(0,0,0,0.6)",
            }}
          >
            Definitely
            <br />
            Chosen
          </motion.h1>

          {/* Subtitle */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            <p
              className="text-[0.85rem] sm:text-[0.9rem] font-light leading-relaxed tracking-[0.06em] mb-4"
              style={{
                fontFamily: "var(--font-montserrat)",
                color: "rgba(245,244,243,0.88)",
                maxWidth: "420px",
              }}
            >
              A Ministry of Identity, Restoration,
              <br />
              and Kingdom Activation
            </p>

            {/* Gold divider */}
            <div
              className="h-[1px] w-16"
              style={{
                background: "linear-gradient(90deg, #C58A32, #F5D58D 50%, transparent)",
              }}
            />
          </motion.div>

          {/* Ministry Pillars */}
          <MinistryPillars />

          {/* CTA Buttons */}
          <HeroActions />
        </div>
      </div>

      {/* ── Decorative gold & cream waves ── */}
      <DecorativeWaves />
    </section>
  );
}
