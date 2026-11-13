"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import BrandLogo from "@/components/ui/BrandLogo";
import MobileNavigation from "@/components/layout/MobileNavigation";
import { navItems } from "@/data/navigation";

export default function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      role="banner"
      className={`fixed top-0 left-0 right-0 z-30 transition-all duration-500 ${
        scrolled
          ? "bg-[rgba(8,8,11,0.88)] backdrop-blur-md shadow-[0_2px_24px_rgba(0,0,0,0.5)]"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-[1648px] mx-auto px-6 lg:px-10 xl:px-14 flex items-center justify-between h-[72px] lg:h-[80px]">
        {/* Logo */}
        <BrandLogo size="sm" />

        {/* Desktop Nav */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-1 xl:gap-2">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative px-3 xl:px-4 py-2 text-[0.7rem] xl:text-[0.72rem] tracking-[0.18em] font-medium uppercase transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C58A32] rounded ${
                  isActive
                    ? "text-[#F5D58D]"
                    : "text-[#F5F4F3] hover:text-[#F5D58D]"
                }`}
                style={{ fontFamily: "var(--font-montserrat)" }}
                aria-current={isActive ? "page" : undefined}
              >
                {item.label}
                {/* Gold underline */}
                <span
                  className={`absolute bottom-0 left-3 xl:left-4 right-3 xl:right-4 h-[1.5px] transition-all duration-300 ${
                    isActive
                      ? "opacity-100 scale-x-100"
                      : "opacity-0 scale-x-0 group-hover:opacity-100 group-hover:scale-x-100"
                  }`}
                  style={{
                    background: "linear-gradient(90deg, transparent, #C58A32, transparent)",
                    transformOrigin: "center",
                  }}
                />
              </Link>
            );
          })}
        </nav>

        {/* Mobile trigger */}
        <MobileNavigation />
      </div>
    </header>
  );
}
