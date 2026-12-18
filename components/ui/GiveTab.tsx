"use client";

import { useRouter, usePathname } from "next/navigation";
import { useEffect } from "react";

export default function GiveTab() {
  const router = useRouter();
  const pathname = usePathname();
  const isOnDonate = pathname === "/donate";

  // Inject keyframes once
  useEffect(() => {
    if (document.getElementById("give-tab-styles")) return;
    const style = document.createElement("style");
    style.id = "give-tab-styles";
    style.textContent = `
      @keyframes slideInRight {
        from { transform: translateX(100%); }
        to   { transform: translateX(0); }
      }
      @keyframes slideOutRight {
        from { transform: translateX(0); }
        to   { transform: translateX(100%); }
      }
      .page-slide-in {
        animation: slideInRight 0.45s cubic-bezier(0.22,1,0.36,1) forwards;
      }
      .page-slide-out {
        animation: slideOutRight 0.4s cubic-bezier(0.55,0,1,0.45) forwards;
      }
    `;
    document.head.appendChild(style);
  }, []);

  const handleGive = (e: React.MouseEvent) => {
    e.preventDefault();
    router.push("/donate");
  };

  const handleBack = () => {
    router.push("/");
  };

  const tabBase: React.CSSProperties = {
    position: "fixed",
    top: "50%",
    transform: "translateY(-50%)",
    zIndex: 9999,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    fontFamily: "var(--font-montserrat)",
    fontSize: "0.62rem",
    fontWeight: 700,
    letterSpacing: "0.15em",
    lineHeight: 1,
    padding: "1.2rem 0.55rem",
    cursor: "pointer",
    transition: "padding 0.2s ease, box-shadow 0.2s ease",
  };

  return (
    <>
      {/* GIVE tab — right edge, hidden on /donate */}
      {!isOnDonate && (
        <button
          onClick={handleGive}
          aria-label="Give / Donate"
          className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5D58D]"
          style={{
            ...tabBase,
            right: 0,
            background: "linear-gradient(180deg, #8B5E1A 0%, #C58A32 40%, #F5D58D 70%, #C58A32 100%)",
            color: "#1a0e00",
            borderRadius: "6px 0 0 6px",
            boxShadow: "-3px 0 20px rgba(197,138,50,0.35)",
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLElement).style.paddingRight = "0.85rem";
            (e.currentTarget as HTMLElement).style.boxShadow = "-6px 0 28px rgba(197,138,50,0.55)";
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLElement).style.paddingRight = "0.55rem";
            (e.currentTarget as HTMLElement).style.boxShadow = "-3px 0 20px rgba(197,138,50,0.35)";
          }}
        >
          {["G","I","V","E"].map((l, i) => <span key={i} style={{ display: "block" }}>{l}</span>)}
        </button>
      )}

      {/* BACK tab — left edge, only on /donate */}
      {isOnDonate && (
        <button
          onClick={handleBack}
          aria-label="Go back"
          className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5D58D]"
          style={{
            ...tabBase,
            left: 0,
            background: "linear-gradient(180deg, #1a0a22 0%, #41204F 50%, #652A75 100%)",
            color: "rgba(245,213,141,0.9)",
            borderRadius: "0 6px 6px 0",
            boxShadow: "3px 0 20px rgba(101,42,117,0.5)",
            border: "1px solid rgba(197,138,50,0.2)",
            borderLeft: "none",
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLElement).style.paddingLeft = "0.85rem";
            (e.currentTarget as HTMLElement).style.boxShadow = "6px 0 28px rgba(101,42,117,0.7)";
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLElement).style.paddingLeft = "0.55rem";
            (e.currentTarget as HTMLElement).style.boxShadow = "3px 0 20px rgba(101,42,117,0.5)";
          }}
        >
          {["B","A","C","K"].map((l, i) => <span key={i} style={{ display: "block" }}>{l}</span>)}
        </button>
      )}
    </>
  );
}
