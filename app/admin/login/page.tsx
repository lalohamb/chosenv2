"use client";

import { useState } from "react";
import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/client";

export const metadata: Metadata = {
  title: "Admin Login",
  robots: { index: false, follow: false },
};

export default function AdminLoginPage() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const supabase = createClient();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    setErrorMsg("");

    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: {
        emailRedirectTo: `${window.location.origin}/api/auth/callback`,
      },
    });

    if (error) {
      setErrorMsg(error.message);
      setStatus("error");
    } else {
      setStatus("sent");
    }
  };

  const inputStyle = {
    background: "rgba(255,255,255,0.05)",
    border: "1.5px solid rgba(197,138,50,0.3)",
    color: "#F5F4F3",
    fontFamily: "var(--font-montserrat)",
    borderRadius: "0.5rem",
    padding: "0.65rem 1rem",
    fontSize: "0.82rem",
    width: "100%",
    outline: "none",
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center px-4"
      style={{ background: "linear-gradient(160deg, #08080B 0%, #41204F 60%, #08080B 100%)" }}
    >
      <div
        className="w-full max-w-sm rounded-2xl overflow-hidden"
        style={{ border: "1px solid rgba(197,138,50,0.25)", background: "rgba(255,255,255,0.02)" }}
      >
        <div
          className="px-6 py-5"
          style={{
            background: "linear-gradient(135deg, #41204F, #652A75)",
            borderBottom: "1px solid rgba(197,138,50,0.2)",
          }}
        >
          <p
            className="text-[0.6rem] tracking-[0.3em] uppercase mb-1"
            style={{ color: "rgba(245,213,141,0.8)", fontFamily: "var(--font-montserrat)" }}
          >
            Definitely-Chosen Ministries
          </p>
          <h1
            className="text-lg font-light tracking-[0.1em] uppercase text-[#F5F4F3]"
            style={{ fontFamily: "var(--font-montserrat)" }}
          >
            Admin Access
          </h1>
        </div>

        <div className="p-6">
          {status === "sent" ? (
            <div className="text-center py-6">
              <div
                className="inline-flex items-center justify-center w-14 h-14 rounded-full mb-4"
                style={{ border: "2px solid #C58A32", background: "rgba(197,138,50,0.1)" }}
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M4 12 L10 18 L20 6" stroke="#F5D58D" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <p
                className="text-[0.85rem] leading-relaxed"
                style={{ color: "rgba(217,202,184,0.85)", fontFamily: "var(--font-montserrat)" }}
              >
                Magic link sent to{" "}
                <strong style={{ color: "#F5D58D" }}>{email}</strong>.
                <br />Check your inbox and click the link to sign in.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label
                  htmlFor="admin-email"
                  style={{
                    display: "block",
                    fontSize: "0.62rem",
                    letterSpacing: "0.2em",
                    textTransform: "uppercase",
                    color: "rgba(217,202,184,0.7)",
                    fontFamily: "var(--font-montserrat)",
                    marginBottom: "0.4rem",
                    fontWeight: 500,
                  }}
                >
                  Email Address
                </label>
                <input
                  id="admin-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  style={inputStyle}
                  placeholder="your@email.com"
                  autoComplete="email"
                />
              </div>

              {status === "error" && (
                <p
                  className="text-[0.78rem]"
                  style={{ color: "#f87171", fontFamily: "var(--font-montserrat)" }}
                >
                  {errorMsg}
                </p>
              )}

              <button
                type="submit"
                disabled={status === "sending"}
                className="w-full py-3.5 rounded-full font-semibold text-[0.78rem] tracking-[0.12em] uppercase transition-all duration-300 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5D58D] disabled:opacity-50 disabled:cursor-not-allowed"
                style={{
                  fontFamily: "var(--font-montserrat)",
                  background: "linear-gradient(135deg, #8B5E1A 0%, #C58A32 40%, #F5D58D 70%, #C58A32 100%)",
                  color: "#1a0e00",
                  boxShadow: "0 4px 16px rgba(197,138,50,0.3)",
                }}
              >
                {status === "sending" ? "Sending…" : "Send Magic Link"}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
