"use client";

import Link from "next/link";
import BrandLogo from "@/components/ui/BrandLogo";
import { navItems } from "@/data/navigation";

function InstagramIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

export default function SiteFooter() {
  const year = 2025;

  return (
    <footer
      role="contentinfo"
      className="bg-[#08080B] border-t"
      style={{ borderColor: "rgba(197,138,50,0.15)" }}
    >
      <div className="max-w-[1648px] mx-auto px-6 lg:px-14 py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
          {/* Brand */}
          <div>
            <BrandLogo size="sm" />
            <p
              className="mt-4 text-[0.8rem] leading-relaxed max-w-xs"
              style={{ fontFamily: "var(--font-montserrat)", color: "rgba(217,202,184,0.7)" }}
            >
              A ministry of identity, restoration, and Kingdom activation — equipping
              believers to walk fully in their God-given purpose.
            </p>

            {/* Social links */}
            <div className="flex items-center gap-4 mt-5">
              <a
                href="https://www.instagram.com/definitelychosen"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Definitely-Chosen on Instagram"
                className="flex items-center justify-center w-9 h-9 rounded-full transition-all duration-200 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C58A32]"
                style={{
                  border: "1px solid rgba(197,138,50,0.4)",
                  color: "#D9CAB8",
                  background: "rgba(197,138,50,0.06)",
                }}
              >
                <InstagramIcon />
              </a>
              <a
                href="https://www.facebook.com/definitelychosen"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Definitely-Chosen on Facebook"
                className="flex items-center justify-center w-9 h-9 rounded-full transition-all duration-200 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C58A32]"
                style={{
                  border: "1px solid rgba(197,138,50,0.4)",
                  color: "#D9CAB8",
                  background: "rgba(197,138,50,0.06)",
                }}
              >
                <FacebookIcon />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <nav aria-label="Footer navigation">
            <p
              className="text-[0.6rem] font-semibold tracking-[0.3em] uppercase mb-4"
              style={{ color: "#C58A32", fontFamily: "var(--font-montserrat)" }}
            >
              Navigate
            </p>
            <ul className="space-y-2">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-[0.8rem] tracking-[0.08em] transition-colors duration-200 hover:text-[#F5D58D] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C58A32] rounded"
                    style={{ color: "rgba(217,202,184,0.7)", fontFamily: "var(--font-montserrat)" }}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/shop"
                  className="text-[0.8rem] tracking-[0.08em] transition-colors duration-200 hover:text-[#F5D58D] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C58A32] rounded"
                  style={{ color: "rgba(217,202,184,0.7)", fontFamily: "var(--font-montserrat)" }}
                >
                  Shop
                </Link>
              </li>
            </ul>
          </nav>

          {/* Contact */}
          <div>
            <p
              className="text-[0.6rem] font-semibold tracking-[0.3em] uppercase mb-4"
              style={{ color: "#C58A32", fontFamily: "var(--font-montserrat)" }}
            >
              Contact
            </p>
            <ul
              className="space-y-2 text-[0.8rem]"
              style={{ color: "rgba(217,202,184,0.7)", fontFamily: "var(--font-montserrat)" }}
            >
              <li>
                <a
                  href="tel:8155790015"
                  className="hover:text-[#F5D58D] transition-colors duration-200"
                >
                  (815) 579-0015
                </a>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="hover:text-[#F5D58D] transition-colors duration-200"
                >
                  Send a Message
                </Link>
              </li>
              <li>
                <Link
                  href="/events"
                  className="hover:text-[#F5D58D] transition-colors duration-200"
                >
                  Upcoming Events
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[0.7rem]"
          style={{
            borderTop: "1px solid rgba(197,138,50,0.12)",
            color: "rgba(217,202,184,0.45)",
            fontFamily: "var(--font-montserrat)",
          }}
        >
          <span>© {year} Definitely-Chosen Ministries LLC. All rights reserved.</span>
          <span>Minister LaTonya Taylor</span>
        </div>
      </div>
    </footer>
  );
}
