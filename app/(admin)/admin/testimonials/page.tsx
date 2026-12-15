"use client";

import { useEffect, useState } from "react";

interface Testimonial {
  id: string;
  name: string;
  product: string | null;
  quote: string;
  approved: boolean;
  created_at: string;
}

export default function TestimonialsAdminPage() {
  const [rows, setRows] = useState<Testimonial[]>([]);
  const [saving, setSaving] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/admin/testimonials").then((r) => r.json()).then(setRows);
  }, []);

  const toggle = async (id: string, approved: boolean) => {
    setSaving(id);
    await fetch("/api/admin/testimonials", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, approved }),
    });
    setRows((prev) => prev.map((r) => (r.id === id ? { ...r, approved } : r)));
    setSaving(null);
  };

  const th: React.CSSProperties = {
    padding: "0.6rem 1rem",
    fontSize: "0.6rem",
    letterSpacing: "0.2em",
    textTransform: "uppercase",
    color: "#C58A32",
    textAlign: "left",
    borderBottom: "1px solid rgba(197,138,50,0.2)",
    whiteSpace: "nowrap",
  };

  const td: React.CSSProperties = {
    padding: "0.75rem 1rem",
    fontSize: "0.78rem",
    color: "rgba(217,202,184,0.85)",
    borderBottom: "1px solid rgba(197,138,50,0.08)",
    verticalAlign: "top",
  };

  return (
    <>
      <div style={{ marginBottom: "2rem" }}>
        <p style={{ fontSize: "0.6rem", letterSpacing: "0.3em", textTransform: "uppercase", color: "#C58A32", marginBottom: "0.5rem" }}>Admin</p>
        <h1 style={{ fontSize: "1.5rem", fontWeight: 300, letterSpacing: "0.1em", textTransform: "uppercase", color: "#F5F4F3" }}>Testimonials</h1>
        <p style={{ fontSize: "0.72rem", color: "rgba(217,202,184,0.4)", marginTop: "0.25rem" }}>Approve testimonials to display them publicly on the site.</p>
      </div>

      {!rows.length ? (
        <p style={{ color: "rgba(217,202,184,0.4)", fontSize: "0.82rem" }}>No testimonials yet.</p>
      ) : (
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr>
                <th style={th}>Date</th>
                <th style={th}>Name</th>
                <th style={th}>Product</th>
                <th style={th}>Quote</th>
                <th style={th}>Approved</th>
                <th style={th}>Action</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.id}>
                  <td style={td}>{new Date(r.created_at).toLocaleDateString()}</td>
                  <td style={td}>{r.name}</td>
                  <td style={td}>{r.product ?? "—"}</td>
                  <td style={{ ...td, maxWidth: 360 }}>{r.quote}</td>
                  <td style={td}>
                    <span style={{ color: r.approved ? "#86efac" : "rgba(217,202,184,0.3)" }}>
                      {r.approved ? "Yes" : "No"}
                    </span>
                  </td>
                  <td style={td}>
                    <button
                      onClick={() => toggle(r.id, !r.approved)}
                      disabled={saving === r.id}
                      style={{
                        padding: "0.3rem 0.8rem",
                        borderRadius: "2rem",
                        fontSize: "0.65rem",
                        letterSpacing: "0.1em",
                        textTransform: "uppercase",
                        background: r.approved
                          ? "rgba(255,255,255,0.06)"
                          : "linear-gradient(135deg, #8B5E1A, #C58A32 50%, #F5D58D)",
                        color: r.approved ? "rgba(217,202,184,0.6)" : "#1a0e00",
                        border: r.approved ? "1px solid rgba(197,138,50,0.2)" : "none",
                        cursor: "pointer",
                        opacity: saving === r.id ? 0.5 : 1,
                        fontFamily: "var(--font-montserrat)",
                      }}
                    >
                      {saving === r.id ? "…" : r.approved ? "Revoke" : "Approve"}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
