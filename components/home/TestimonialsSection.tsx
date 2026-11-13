"use client";

import { motion } from "framer-motion";
import { testimonials } from "@/data/testimonials";
import SectionHeading from "@/components/ui/SectionHeading";

export default function TestimonialsSection() {
  return (
    <section
      className="relative py-20 px-6 lg:px-14 overflow-hidden"
      aria-labelledby="testimonials-heading"
      style={{ background: "linear-gradient(180deg, #08080B 0%, #141016 50%, #08080B 100%)" }}
    >
      {/* Ambient glow */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 70% 50% at 50% 50%, rgba(65,32,79,0.18) 0%, transparent 70%)",
        }}
      />

      <div className="relative max-w-[1400px] mx-auto">
        <div id="testimonials-heading">
          <SectionHeading
            eyebrow="What People Are Saying"
            title="Testimonies"
            subtitle="The anointing on these products and this ministry is real. Here is what the community has experienced."
            center
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-4">
          {testimonials.map((t, i) => (
            <motion.blockquote
              key={t.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="relative flex flex-col p-6 rounded-2xl"
              style={{
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(197,138,50,0.18)",
              }}
            >
              {/* Quote mark */}
              <span
                aria-hidden="true"
                className="absolute top-4 right-5 text-5xl leading-none select-none"
                style={{ color: "rgba(197,138,50,0.15)", fontFamily: "Georgia, serif" }}
              >
                &ldquo;
              </span>

              {t.product && (
                <p
                  className="text-[0.6rem] tracking-[0.25em] uppercase mb-3 font-medium"
                  style={{ color: "#C58A32", fontFamily: "var(--font-montserrat)" }}
                >
                  {t.product}
                </p>
              )}

              <p
                className="text-[0.85rem] leading-relaxed flex-1 mb-5"
                style={{ color: "rgba(245,244,243,0.82)", fontFamily: "var(--font-montserrat)" }}
              >
                &ldquo;{t.quote}&rdquo;
              </p>

              <footer>
                <div
                  className="h-[1px] w-8 mb-3"
                  style={{ background: "linear-gradient(90deg, #C58A32, transparent)" }}
                />
                <cite
                  className="not-italic text-[0.75rem] font-medium tracking-[0.1em]"
                  style={{ color: "#D9CAB8", fontFamily: "var(--font-montserrat)" }}
                >
                  — {t.name}
                </cite>
              </footer>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
