import { adminClient } from "@/lib/supabase/admin";

export default async function PrayerRequestsPage() {
  const { data: rows } = await adminClient
    .from("prayer_requests")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(200);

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
        <h1 style={{ fontSize: "1.5rem", fontWeight: 300, letterSpacing: "0.1em", textTransform: "uppercase", color: "#F5F4F3" }}>Prayer Requests</h1>
        <p style={{ fontSize: "0.72rem", color: "rgba(217,202,184,0.4)", marginTop: "0.25rem" }}>All requests are confidential. Handle with care.</p>
      </div>

      {!rows?.length ? (
        <p style={{ color: "rgba(217,202,184,0.4)", fontSize: "0.82rem" }}>No prayer requests yet.</p>
      ) : (
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr>
                <th style={th}>Date</th>
                <th style={th}>Name</th>
                <th style={th}>Email</th>
                <th style={th}>Phone</th>
                <th style={th}>Request</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.id}>
                  <td style={td}>{new Date(r.created_at).toLocaleDateString()}</td>
                  <td style={td}>{r.name}</td>
                  <td style={td}>{r.email}</td>
                  <td style={td}>{r.phone ?? "—"}</td>
                  <td style={{ ...td, maxWidth: 400 }}>{r.request}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
