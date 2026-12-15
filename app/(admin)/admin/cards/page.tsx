"use client";

import { useEffect, useState } from "react";

interface CardOrder {
  id: string;
  your_name: string;
  your_email: string;
  recipient_name: string;
  occasion: string;
  relationship: string;
  what_they_mean: string;
  message_theme: string | null;
  special_instructions: string | null;
  status: string;
  created_at: string;
}

const STATUSES = ["pending", "in-progress", "completed", "delivered"];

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
  padding: "0.65rem 1rem",
  fontSize: "0.78rem",
  color: "rgba(217,202,184,0.85)",
  borderBottom: "1px solid rgba(197,138,50,0.08)",
  verticalAlign: "top",
};

const selectStyle: React.CSSProperties = {
  background: "rgba(255,255,255,0.04)",
  border: "1px solid rgba(197,138,50,0.2)",
  color: "#F5F4F3",
  borderRadius: "0.35rem",
  padding: "0.3rem 0.5rem",
  fontSize: "0.75rem",
  fontFamily: "var(--font-montserrat)",
  outline: "none",
  cursor: "pointer",
};

export default function AdminCardsPage() {
  const [rows, setRows] = useState<CardOrder[]>([]);
  const [saving, setSaving] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/admin/cards").then((r) => r.json()).then(setRows);
  }, []);

  const updateStatus = async (id: string, status: string) => {
    setSaving(id);
    await fetch("/api/admin/cards", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status }),
    });
    setRows((prev) => prev.map((r) => (r.id === id ? { ...r, status } : r)));
    setSaving(null);
  };

  const statusColor = (s: string) => ({
    pending: "rgba(217,202,184,0.4)",
    "in-progress": "#F5D58D",
    completed: "#86efac",
    delivered: "#6ee7b7",
  }[s] ?? "rgba(217,202,184,0.4)");

  return (
    <>
      <div style={{ marginBottom: "2rem" }}>
        <p style={{ fontSize: "0.6rem", letterSpacing: "0.3em", textTransform: "uppercase", color: "#C58A32", marginBottom: "0.5rem" }}>Admin</p>
        <h1 style={{ fontSize: "1.5rem", fontWeight: 300, letterSpacing: "0.1em", textTransform: "uppercase", color: "#F5F4F3" }}>Card Requests</h1>
      </div>

      {!rows.length ? (
        <p style={{ color: "rgba(217,202,184,0.4)", fontSize: "0.82rem" }}>No card requests yet.</p>
      ) : (
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr>
                <th style={th}>Date</th>
                <th style={th}>From</th>
                <th style={th}>Email</th>
                <th style={th}>Recipient</th>
                <th style={th}>Occasion</th>
                <th style={th}>Status</th>
                <th style={th}>What They Mean</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.id}>
                  <td style={td}>{new Date(r.created_at).toLocaleDateString()}</td>
                  <td style={td}>{r.your_name}</td>
                  <td style={td}>{r.your_email}</td>
                  <td style={td}>{r.recipient_name}</td>
                  <td style={td}>{r.occasion}</td>
                  <td style={td}>
                    <select
                      value={r.status}
                      onChange={(e) => updateStatus(r.id, e.target.value)}
                      disabled={saving === r.id}
                      style={{ ...selectStyle, color: statusColor(r.status) }}
                    >
                      {STATUSES.map((s) => (
                        <option key={s} value={s} style={{ background: "#141016", color: "#F5F4F3" }}>{s}</option>
                      ))}
                    </select>
                  </td>
                  <td style={{ ...td, maxWidth: 280 }}>{r.what_they_mean}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
