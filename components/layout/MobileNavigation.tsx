"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { X, Menu } from "lucide-react";
import { navItems } from "@/data/navigation";

export default function MobileNavigation() {
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
      menuRef.current?.querySelector("a")?.focus();
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, []);

  return (
    <>
      <button
        ref={triggerRef}
        onClick={() => setOpen(true)}
        aria-label="Open navigation menu"
        aria-expanded={open}
        aria-controls="mobile-menu"
        className="lg:hidden p-2 text-[#F5F4F3] hover:text-[#F5D58D] transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C58A32] rounded"
      >
        <Menu size={24} />
      </button>

      {/* Backdrop */}
      {open && (
        <div
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm"
          onClick={() => setOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Drawer */}
      <div
        id="mobile-menu"
        ref={menuRef}
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
        className={`fixed top-0 right-0 z-50 h-full w-72 flex flex-col transition-transform duration-300 ease-in-out ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
        style={{
          background: "linear-gradient(160deg, #141016 0%, #41204F 100%)",
          borderLeft: "1px solid rgba(197,138,50,0.2)",
        }}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-[rgba(197,138,50,0.2)]">
          <span
            className="text-[#F5D58D] tracking-[0.3em] text-xs font-medium uppercase"
            style={{ fontFamily: "var(--font-montserrat)" }}
          >
            Navigation
          </span>
          <button
            onClick={() => setOpen(false)}
            aria-label="Close navigation menu"
            className="p-1 text-[#D9CAB8] hover:text-[#F5D58D] transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C58A32] rounded"
          >
            <X size={20} />
          </button>
        </div>

        {/* Links */}
        <nav className="flex-1 overflow-y-auto py-6 px-6">
          <ul className="space-y-1">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block py-3 px-2 text-[#F5F4F3] hover:text-[#F5D58D] tracking-[0.15em] text-sm font-medium uppercase transition-colors duration-200 border-b border-[rgba(197,138,50,0.1)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C58A32] rounded"
                  style={{ fontFamily: "var(--font-montserrat)" }}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Footer accent */}
        <div className="px-6 py-5 border-t border-[rgba(197,138,50,0.2)]">
          <div
            className="text-center text-[0.6rem] tracking-[0.3em] uppercase"
            style={{ color: "rgba(197,138,50,0.5)", fontFamily: "var(--font-montserrat)" }}
          >
            Definitely-Chosen Ministries
          </div>
        </div>
      </div>
    </>
  );
}
