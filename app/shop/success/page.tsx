import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/ui/SiteFooter";
import PageShell from "@/components/ui/PageShell";

export const metadata: Metadata = {
  title: "Order Confirmed",
  robots: { index: false, follow: false },
};

export default function ShopSuccessPage() {
  return (
    <>
      <SiteHeader />
      <PageShell>
        <div className="max-w-lg mx-auto px-6 py-24 text-center">
          {/* Gold checkmark */}
          <div
            className="inline-flex items-center justify-center w-20 h-20 rounded-full mb-8 mx-auto"
            style={{
              border: "2px solid #C58A32",
              background: "rgba(197,138,50,0.1)",
              boxShadow: "0 0 30px rgba(197,138,50,0.2)",
            }}
          >
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
              <path
                d="M6 16 L13 23 L26 9"
                stroke="#F5D58D"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          <p
            className="text-[0.65rem] font-medium tracking-[0.35em] uppercase mb-3"
            style={{
              fontFamily: "var(--font-montserrat)",
              background: "linear-gradient(90deg, #F5D58D, #C58A32)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Order Confirmed
          </p>

          <h1
            className="text-3xl font-light tracking-[0.1em] uppercase text-[#F5F4F3] mb-4"
            style={{ fontFamily: "var(--font-montserrat)" }}
          >
            Thank You
          </h1>

          <p
            className="text-[0.88rem] leading-relaxed mb-8"
            style={{ color: "rgba(217,202,184,0.8)", fontFamily: "var(--font-montserrat)" }}
          >
            Your order has been received. You will get a confirmation email shortly.
            For customizable items, we will reach out to gather your personalization details.
            Every item will be prayed over before it ships to you.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/shop"
              className="px-7 py-3.5 rounded-full font-semibold text-[0.78rem] tracking-[0.12em] uppercase transition-all duration-300 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5D58D]"
              style={{
                fontFamily: "var(--font-montserrat)",
                background: "linear-gradient(135deg, #8B5E1A 0%, #C58A32 40%, #F5D58D 70%, #C58A32 100%)",
                color: "#1a0e00",
                boxShadow: "0 4px 16px rgba(197,138,50,0.35)",
              }}
            >
              Continue Shopping
            </Link>
            <Link
              href="/"
              className="px-7 py-3.5 rounded-full font-medium text-[0.78rem] tracking-[0.12em] uppercase transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5F4F3]"
              style={{
                fontFamily: "var(--font-montserrat)",
                color: "#F5F4F3",
                border: "1.5px solid rgba(245,244,243,0.4)",
              }}
            >
              Back to Home
            </Link>
          </div>
        </div>
      </PageShell>
      <SiteFooter />
    </>
  );
}
