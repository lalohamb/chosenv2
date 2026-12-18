"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import BrandLogo from "@/components/ui/BrandLogo";
import MobileNavigation from "@/components/layout/MobileNavigation";
import { navItems } from "@/data/navigation";

// Split nav items evenly around the centered logo
const mid = Math.ceil(navItems.length / 2);
const leftNav  = navItems.slice(0, mid);
const rightNav = navItems.slice(mid);

function NavLink({ href, label }: { href: string; label: string }) {
  const pathname = usePathname();
  const isActive = pathname === href;

  return (
    <Link
      href={href}
      aria-current={isActive ? "page" : undefined}
      className="group relative px-3 py-1.5 text-[0.62rem] tracking-[0.2em] font-medium uppercase transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C58A32] rounded whitespace-nowrap"
      style={{
        fontFamily: "var(--font-montserrat)",
        color: isActive ? "#F5D58D" : "rgba(245,244,243,0.75)",
      }}
    >
      {label}
      {/* animated underline */}
      <span
        className="absolute bottom-0 left-0 right-0 h-px transition-all duration-300 origin-center"
        style={{
          background: "linear-gradient(90deg, transparent, #C58A32, transparent)",
          transform: isActive ? "scaleX(1)" : "scaleX(0)",
          opacity: isActive ? 1 : 0,
        }}
      />
      <span
        className="absolute bottom-0 left-0 right-0 h-px transition-all duration-300 origin-center opacity-0 group-hover:opacity-100 group-hover:scale-x-100 scale-x-0"
        style={{ background: "linear-gradient(90deg, transparent, rgba(197,138,50,0.5), transparent)" }}
      />
    </Link>
  );
}

export default function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      role="banner"
      className="fixed top-0 left-0 right-0 z-30 transition-all duration-500"
      style={{
        background: scrolled
          ? "rgba(8,8,11,0.92)"
          : "linear-gradient(180deg, rgba(8,8,11,0.75) 0%, transparent 100%)",
        backdropFilter: scrolled ? "blur(16px)" : "none",
        WebkitBackdropFilter: scrolled ? "blur(16px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(197,138,50,0.12)" : "1px solid transparent",
        boxShadow: scrolled ? "0 4px 32px rgba(0,0,0,0.4)" : "none",
      }}
    >
      {/* Thin gold top accent line */}
      <div
        className="absolute top-0 left-0 right-0 h-[1.5px]"
        style={{ background: "linear-gradient(90deg, transparent 0%, rgba(197,138,50,0.6) 30%, #F5D58D 50%, rgba(197,138,50,0.6) 70%, transparent 100%)" }}
        aria-hidden="true"
      />

      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 xl:px-14 h-[72px] lg:h-[84px] flex items-center justify-between lg:justify-center gap-4 lg:gap-0">

        {/* Left nav */}
        <nav aria-label="Primary navigation left" className="hidden lg:flex items-center gap-1 flex-1 justify-end pr-8">
          {leftNav.map((item) => (
            <NavLink key={item.href} href={item.href} label={item.label} />
          ))}
        </nav>

        {/* Centered logo */}
        <div className="shrink-0">
          <BrandLogo size="sm" />
        </div>

        {/* Right nav + CTA */}
        <nav aria-label="Primary navigation right" className="hidden lg:flex items-center gap-1 flex-1 justify-start pl-8">
          {rightNav.map((item) => (
            <NavLink key={item.href} href={item.href} label={item.label} />
          ))}
          {/* Donate CTA pill */}
          <Link
            href="/donate"
            className="ml-4 px-4 py-1.5 rounded-full text-[0.6rem] tracking-[0.18em] font-semibold uppercase transition-all duration-300 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5D58D] whitespace-nowrap"
            style={{
              fontFamily: "var(--font-montserrat)",
              background: "linear-gradient(135deg, #8B5E1A, #C58A32 50%, #F5D58D)",
              color: "#1a0e00",
              boxShadow: "0 2px 12px rgba(197,138,50,0.3)",
            }}
          >
            Give
          </Link>
        </nav>

        {/* Mobile trigger */}
        <MobileNavigation />
      </div>
    </header>
  );
}
