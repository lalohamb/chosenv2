import { adminClient } from "@/lib/supabase/admin";

export default async function SubscribersPage() {
  const { data: rows } = await adminClient
    .from("newsletter_subscribers")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(500);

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
  };

  return (
    <>
      <div style={{ marginBottom: "2rem" }}>
        <p style={{ fontSize: "0.6rem", letterSpacing: "0.3em", textTransform: "uppercase", color: "#C58A32", marginBottom: "0.5rem" }}>Admin</p>
        <h1 style={{ fontSize: "1.5rem", fontWeight: 300, letterSpacing: "0.1em", textTransform: "uppercase", color: "#F5F4F3" }}>
          Newsletter Subscribers
        </h1>
        <p style={{ fontSize: "0.75rem", color: "rgba(217,202,184,0.4)", marginTop: "0.25rem" }}>
          {rows?.length ?? 0} total
        </p>
      </div>

      {!rows?.length ? (
        <p style={{ color: "rgba(217,202,184,0.4)", fontSize: "0.82rem" }}>No subscribers yet.</p>
      ) : (
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr>
                <th style={th}>Date</th>
                <th style={th}>Email</th>
                <th style={th}>Source</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.id}>
                  <td style={td}>{new Date(r.created_at).toLocaleDateString()}</td>
                  <td style={td}>{r.email}</td>
                  <td style={td}>{r.source}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
