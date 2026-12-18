"use client";

import Link from "next/link";
import BrandLogo from "@/components/ui/BrandLogo";

const socials = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/definitelychosen",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/definitelychosen",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    ),
  },
  {
    label: "YouTube",
    href: "https://www.youtube.com/@definitelychosen",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.96-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z" />
        <polygon fill="#08080B" points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" />
      </svg>
    ),
  },
  {
    label: "TikTok",
    href: "https://www.tiktok.com/@definitelychosen",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.75a4.85 4.85 0 0 1-1.01-.06z" />
      </svg>
    ),
  },
];

const col1Links = [
  { label: "Home", href: "/" },
  { label: "Ministry", href: "/ministry" },
  { label: "Teaching", href: "/teaching" },
];

const col2Links = [
  { label: "Prayer Card", href: "/prayer-card" },
  { label: "Devotionals", href: "/devotionals" },
  { label: "Resources", href: "/resources" },
];

const col3Links = [
  { label: "About", href: "/about" },
  { label: "Events", href: "/events" },
  { label: "Shop", href: "/shop" },
  { label: "Donate", href: "/donate" },
  { label: "Contact", href: "/contact" },
];

function NavCol({ links, ariaLabel }: { links: { label: string; href: string }[]; ariaLabel: string }) {
  return (
    <nav aria-label={ariaLabel}>
      <ul className="space-y-2">
        {links.map(({ label, href }) => (
          <li key={href}>
            <Link
              href={href}
              className="text-[0.72rem] tracking-[0.06em] transition-colors duration-200 hover:text-[#F5D58D]"
              style={{ color: "rgba(217,202,184,0.6)", fontFamily: "var(--font-montserrat)" }}
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default function SiteFooter() {
  return (
    <footer
      role="contentinfo"
      style={{
        background: "linear-gradient(180deg, #08080B 0%, #0d0910 100%)",
        borderTop: "1px solid rgba(197,138,50,0.15)",
      }}
    >
      <div className="max-w-[1200px] mx-auto px-6 lg:px-14 py-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-26 items-start">

          {/* Brand */}
          <div className="md:col-span-1">
            <BrandLogo size="sm" />
            <p
              className="mt-3 text-[0.75rem] leading-relaxed"
              style={{ fontFamily: "var(--font-montserrat)", color: "rgba(217,202,184,0.55)" }}
            >
              Identity · Restoration · Kingdom Activation
            </p>

            <div className="flex items-center gap-2 mt-4">
              {socials.map(({ label, href, icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Definitely-Chosen on ${label}`}
                  className="flex items-center justify-center w-7 h-7 rounded-full transition-all duration-200 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C58A32]"
                  style={{
                    border: "1px solid rgba(197,138,50,0.3)",
                    color: "rgba(217,202,184,0.6)",
                    background: "rgba(197,138,50,0.05)",
                  }}
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>

          <NavCol links={col1Links} ariaLabel="Footer navigation column 1" />
          <NavCol links={col2Links} ariaLabel="Footer navigation column 2" />
          <NavCol links={col3Links} ariaLabel="Footer navigation column 3" />

        </div>
      </div>

      {/* Bottom bar */}
      <div style={{ borderTop: "1px solid rgba(197,138,50,0.08)" }}>
        <div
          className="max-w-[1200px] mx-auto px-6 lg:px-14 py-4 flex flex-col sm:flex-row items-center justify-between gap-2"
          style={{ fontFamily: "var(--font-montserrat)", color: "rgba(217,202,184,0.3)", fontSize: "0.65rem", letterSpacing: "0.05em" }}
        >
          <span>© 2025 Definitely-Chosen Ministries LLC. All rights reserved.</span>
          <span>Minister LaTonya Taylor · Chicago Area, IL</span>
        </div>
      </div>
    </footer>
  );
}
