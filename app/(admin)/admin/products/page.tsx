"use client";

import { useEffect, useState } from "react";

interface Product {
  id: string;
  name: string;
  line: string;
  price: number;
  description: string;
  category: string;
  customizable: boolean;
  active: boolean;
  updated_at: string;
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

export default function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [saving, setSaving] = useState<string | null>(null);
  const [edits, setEdits] = useState<Record<string, Partial<Product>>>({});

  useEffect(() => {
    fetch("/api/admin/products").then((r) => r.json()).then(setProducts);
  }, []);

  const setEdit = (id: string, field: keyof Product, value: unknown) => {
    setEdits((prev) => ({ ...prev, [id]: { ...prev[id], [field]: value } }));
  };

  const save = async (id: string) => {
    const patch = edits[id];
    if (!patch) return;
    setSaving(id);
    await fetch("/api/admin/products", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, ...patch }),
    });
    setProducts((prev) => prev.map((p) => (p.id === id ? { ...p, ...patch } : p)));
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
        <h1 style={{ fontSize: "1.5rem", fontWeight: 300, letterSpacing: "0.1em", textTransform: "uppercase", color: "#F5F4F3" }}>Products</h1>
        <p style={{ fontSize: "0.72rem", color: "rgba(217,202,184,0.4)", marginTop: "0.25rem" }}>Edit price, description, or toggle active. Changes save to database immediately.</p>
      </div>

      <div style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr>
              <th style={th}>Name</th>
              <th style={th}>Line</th>
              <th style={th}>Category</th>
              <th style={th}>Price ($)</th>
              <th style={th}>Active</th>
              <th style={th}>Action</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => {
              const e = edits[p.id] ?? {};
              const dirty = !!edits[p.id];
              return (
                <tr key={p.id}>
                  <td style={td}>{p.name}</td>
                  <td style={td}>{p.line}</td>
                  <td style={td}>{p.category}</td>
                  <td style={{ ...td, width: 90 }}>
                    <input
                      type="number"
                      step="0.01"
                      min="0"
                      value={e.price ?? p.price}
                      onChange={(ev) => setEdit(p.id, "price", parseFloat(ev.target.value))}
                      style={inputStyle}
                    />
                  </td>
                  <td style={td}>
                    <input
                      type="checkbox"
                      checked={e.active ?? p.active}
                      onChange={(ev) => setEdit(p.id, "active", ev.target.checked)}
                      style={{ accentColor: "#C58A32", width: 16, height: 16 }}
                    />
                  </td>
                  <td style={td}>
                    {dirty && (
                      <button
                        onClick={() => save(p.id)}
                        disabled={saving === p.id}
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
                          opacity: saving === p.id ? 0.5 : 1,
                          fontFamily: "var(--font-montserrat)",
                        }}
                      >
                        {saving === p.id ? "Saving…" : "Save"}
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
