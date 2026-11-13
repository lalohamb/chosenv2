"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

interface MinistryPillarProps {
  icon: ReactNode;
  title: string;
  description: string;
  delay?: number;
}

export default function MinistryPillar({
  icon,
  title,
  description,
  delay = 0,
}: MinistryPillarProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
      className="flex flex-col items-center text-center group cursor-default"
      whileHover={{ y: -4 }}
    >
      {/* Gold circle icon boundary */}
      <div
        className="relative flex items-center justify-center mb-4 transition-all duration-300 group-hover:shadow-[0_0_20px_rgba(197,138,50,0.35)]"
        style={{
          width: 80,
          height: 80,
          borderRadius: "50%",
          border: "1.5px solid",
          borderColor: "#C58A32",
          background:
            "radial-gradient(circle at 40% 35%, rgba(197,138,50,0.12) 0%, rgba(8,8,11,0.4) 100%)",
          boxShadow: "0 0 0 1px rgba(197,138,50,0.15), inset 0 1px 0 rgba(245,213,141,0.15)",
        }}
      >
        <div className="transition-transform duration-300 group-hover:scale-110">
          {icon}
        </div>
      </div>

      {/* Title */}
      <h3
        className="text-[0.7rem] font-semibold tracking-[0.3em] uppercase mb-2"
        style={{
          fontFamily: "var(--font-montserrat)",
          color: "#F5F4F3",
          letterSpacing: "0.3em",
        }}
      >
        {title}
      </h3>

      {/* Description */}
      <p
        className="text-[0.72rem] leading-relaxed max-w-[140px]"
        style={{
          fontFamily: "var(--font-montserrat)",
          color: "rgba(217,202,184,0.85)",
        }}
      >
        {description}
      </p>
    </motion.div>
  );
}
