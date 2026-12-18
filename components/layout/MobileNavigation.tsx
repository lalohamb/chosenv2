"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { navItems } from "@/data/navigation";

function HamburgerIcon({ open }: { open: boolean }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <span className="block">
        <line
          x1="3" y1="6" x2="21" y2="6"
          stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"
          style={{
            transformOrigin: "center",
            transition: "transform 0.3s ease, opacity 0.3s ease",
            transform: open ? "rotate(45deg) translate(4px, 4px)" : "none",
          }}
        />
        <line
          x1="3" y1="12" x2="21" y2="12"
          stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"
          style={{
            transition: "opacity 0.2s ease",
            opacity: open ? 0 : 1,
          }}
        />
        <line
          x1="3" y1="18" x2="21" y2="18"
          stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"
          style={{
            transformOrigin: "center",
            transition: "transform 0.3s ease, opacity 0.3s ease",
            transform: open ? "rotate(-45deg) translate(4px, -4px)" : "none",
          }}
        />
      </span>
    </svg>
  );
}

export default function MobileNavigation() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setOpen(false); triggerRef.current?.focus(); }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      {/* Hamburger button */}
      <button
        ref={triggerRef}
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls="mobile-menu"
        className="lg:hidden relative z-50 p-2 transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C58A32] rounded"
        style={{ color: open ? "#F5D58D" : "#F5F4F3" }}
      >
        <HamburgerIcon open={open} />
      </button>

      {/* Full-screen overlay */}
      <div
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
        className="lg:hidden fixed inset-0 z-40 flex flex-col transition-all duration-500"
        style={{
          background: "linear-gradient(160deg, #08080B 0%, #1a0a22 40%, #41204F 100%)",
          opacity: open ? 1 : 0,
          pointerEvents: open ? "auto" : "none",
          transform: open ? "translateY(0)" : "translateY(-8px)",
        }}
      >
        {/* Ambient glow */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{ background: "radial-gradient(ellipse 70% 50% at 50% 80%, rgba(101,42,117,0.3) 0%, transparent 70%)" }}
        />

        {/* Gold top line */}
        <div
          className="absolute top-0 left-0 right-0 h-[1.5px]"
          style={{ background: "linear-gradient(90deg, transparent, #C58A32 30%, #F5D58D 50%, #C58A32 70%, transparent)" }}
          aria-hidden="true"
        />

        {/* Nav links — centered vertically */}
        <nav className="relative flex-1 flex flex-col items-center justify-center gap-1 px-8 pt-20">
          {navItems.map((item, i) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className="group relative py-3 text-center transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C58A32] rounded w-full"
                style={{
                  fontFamily: "var(--font-cormorant)",
                  fontSize: "clamp(1.6rem, 5vw, 2.4rem)",
                  fontWeight: 300,
                  letterSpacing: "0.12em",
                  color: isActive ? "#F5D58D" : "rgba(245,244,243,0.8)",
                  transitionDelay: open ? `${i * 40}ms` : "0ms",
                  transform: open ? "translateY(0)" : "translateY(12px)",
                  opacity: open ? 1 : 0,
                }}
              >
                {item.label}
                <span
                  className="absolute bottom-2 left-1/2 -translate-x-1/2 h-px transition-all duration-300 group-hover:w-16 w-0"
                  style={{ background: "linear-gradient(90deg, transparent, #C58A32, transparent)" }}
                />
              </Link>
            );
          })}

          {/* Donate CTA */}
          <Link
            href="/donate"
            className="mt-6 px-8 py-3 rounded-full font-semibold text-[0.75rem] tracking-[0.2em] uppercase transition-all duration-300 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5D58D]"
            style={{
              fontFamily: "var(--font-montserrat)",
              background: "linear-gradient(135deg, #8B5E1A, #C58A32 50%, #F5D58D)",
              color: "#1a0e00",
              boxShadow: "0 4px 20px rgba(197,138,50,0.35)",
              transitionDelay: open ? `${navItems.length * 40}ms` : "0ms",
              transform: open ? "translateY(0)" : "translateY(12px)",
              opacity: open ? 1 : 0,
            }}
          >
            Give / Donate
          </Link>
        </nav>

        {/* Bottom tagline */}
        <div
          className="relative pb-10 text-center"
          style={{
            transitionDelay: open ? "400ms" : "0ms",
            opacity: open ? 1 : 0,
            transform: open ? "translateY(0)" : "translateY(8px)",
            transition: "all 0.4s ease",
          }}
        >
          <p
            className="text-[0.55rem] tracking-[0.4em] uppercase"
            style={{ color: "rgba(197,138,50,0.45)", fontFamily: "var(--font-montserrat)" }}
          >
            Definitely-Chosen Ministries · Minister LaTonya Taylor
          </p>
        </div>
      </div>
    </>
  );
}
