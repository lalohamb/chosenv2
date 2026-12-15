"use client";

import { useEffect, useState } from "react";

interface Event {
  id: string;
  title: string;
  subtitle: string | null;
  date: string;
  time: string;
  location: string;
  is_free: boolean;
  price: number | null;
  capacity: number;
  active: boolean;
}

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
  verticalAlign: "middle",
};

export default function AdminEventsPage() {
  const [events, setEvents] = useState<Event[]>([]);
  const [saving, setSaving] = useState<string | null>(null);
  const [edits, setEdits] = useState<Record<string, Partial<Event>>>({});

  useEffect(() => {
    fetch("/api/admin/events").then((r) => r.json()).then(setEvents);
  }, []);

  const setEdit = (id: string, field: keyof Event, value: unknown) => {
    setEdits((prev) => ({ ...prev, [id]: { ...prev[id], [field]: value } }));
  };

  const save = async (id: string) => {
    const patch = edits[id];
    if (!patch) return;
    setSaving(id);
    await fetch("/api/admin/events", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, ...patch }),
    });
    setEvents((prev) => prev.map((e) => (e.id === id ? { ...e, ...patch } : e)));
    setEdits((prev) => { const n = { ...prev }; delete n[id]; return n; });
    setSaving(null);
  };

  const inputStyle: React.CSSProperties = {
    background: "rgba(255,255,255,0.04)",
    border: "1px solid rgba(197,138,50,0.2)",
    color: "#F5F4F3",
    borderRadius: "0.35rem",
    padding: "0.3rem 0.5rem",
    fontSize: "0.78rem",
    fontFamily: "var(--font-montserrat)",
    width: "100%",
    outline: "none",
  };

  return (
    <>
      <div style={{ marginBottom: "2rem" }}>
        <p style={{ fontSize: "0.6rem", letterSpacing: "0.3em", textTransform: "uppercase", color: "#C58A32", marginBottom: "0.5rem" }}>Admin</p>
        <h1 style={{ fontSize: "1.5rem", fontWeight: 300, letterSpacing: "0.1em", textTransform: "uppercase", color: "#F5F4F3" }}>Events</h1>
        <p style={{ fontSize: "0.72rem", color: "rgba(217,202,184,0.4)", marginTop: "0.25rem" }}>Edit date, capacity, price, or toggle active. Changes save to database immediately.</p>
      </div>

      <div style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr>
              <th style={th}>Title</th>
              <th style={th}>Date</th>
              <th style={th}>Location</th>
              <th style={th}>Capacity</th>
              <th style={th}>Free?</th>
              <th style={th}>Price ($)</th>
              <th style={th}>Active</th>
              <th style={th}>Action</th>
            </tr>
          </thead>
          <tbody>
            {events.map((ev) => {
              const e = edits[ev.id] ?? {};
              const dirty = !!edits[ev.id];
              return (
                <tr key={ev.id}>
                  <td style={td}>{ev.title}</td>
                  <td style={{ ...td, width: 120 }}>
                    <input
                      type="date"
                      value={e.date ?? ev.date}
                      onChange={(x) => setEdit(ev.id, "date", x.target.value)}
                      style={inputStyle}
                    />
                  </td>
                  <td style={td}>{ev.location}</td>
                  <td style={{ ...td, width: 80 }}>
                    <input
                      type="number"
                      min="1"
                      value={e.capacity ?? ev.capacity}
                      onChange={(x) => setEdit(ev.id, "capacity", parseInt(x.target.value))}
                      style={inputStyle}
                    />
                  </td>
                  <td style={td}>
                    <input
                      type="checkbox"
                      checked={e.is_free ?? ev.is_free}
                      onChange={(x) => setEdit(ev.id, "is_free", x.target.checked)}
                      style={{ accentColor: "#C58A32", width: 16, height: 16 }}
                    />
                  </td>
                  <td style={{ ...td, width: 80 }}>
                    <input
                      type="number"
                      step="0.01"
                      min="0"
                      value={e.price ?? ev.price ?? ""}
                      onChange={(x) => setEdit(ev.id, "price", parseFloat(x.target.value) || null)}
                      style={inputStyle}
                      disabled={e.is_free ?? ev.is_free}
                    />
                  </td>
                  <td style={td}>
                    <input
                      type="checkbox"
                      checked={e.active ?? ev.active}
                      onChange={(x) => setEdit(ev.id, "active", x.target.checked)}
                      style={{ accentColor: "#C58A32", width: 16, height: 16 }}
                    />
                  </td>
                  <td style={td}>
                    {dirty && (
                      <button
                        onClick={() => save(ev.id)}
                        disabled={saving === ev.id}
                        style={{
                          padding: "0.3rem 0.8rem",
                          borderRadius: "2rem",
                          fontSize: "0.65rem",
                          letterSpacing: "0.1em",
                          textTransform: "uppercase",
                          background: "linear-gradient(135deg, #8B5E1A, #C58A32 50%, #F5D58D)",
                          color: "#1a0e00",
                          border: "none",
                          cursor: "pointer",
                          opacity: saving === ev.id ? 0.5 : 1,
                          fontFamily: "var(--font-montserrat)",
                        }}
                      >
                        {saving === ev.id ? "Saving…" : "Save"}
                      </button>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </>
  );
}
