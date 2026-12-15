import { adminClient } from "@/lib/supabase/admin";

export default async function OrdersPage() {
  const { data: orders } = await adminClient
    .from("orders")
    .select("*, order_items(*)")
    .order("created_at", { ascending: false })
    .limit(100);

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
        <h1 style={{ fontSize: "1.5rem", fontWeight: 300, letterSpacing: "0.1em", textTransform: "uppercase", color: "#F5F4F3" }}>Orders</h1>
      </div>

      {!orders?.length ? (
        <p style={{ color: "rgba(217,202,184,0.4)", fontSize: "0.82rem" }}>No orders yet.</p>
      ) : (
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.82rem" }}>
            <thead>
              <tr>
                <th style={th}>Date</th>
                <th style={th}>Customer</th>
                <th style={th}>Total</th>
                <th style={th}>Status</th>
                <th style={th}>Items</th>
                <th style={th}>Session</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order.id}>
                  <td style={td}>{new Date(order.created_at).toLocaleDateString()}</td>
                  <td style={td}>{order.customer_email ?? "—"}</td>
                  <td style={td}>${(order.amount_total / 100).toFixed(2)}</td>
                  <td style={td}>{order.status}</td>
                  <td style={td}>
                    {order.order_items?.map((i: { product_name: string; quantity: number }) => (
                      <div key={i.product_name}>{i.product_name} ×{i.quantity}</div>
                    ))}
                  </td>
                  <td style={{ ...td, fontSize: "0.65rem", color: "rgba(217,202,184,0.4)" }}>
                    {order.stripe_session_id.slice(0, 20)}…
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
