import { createClient } from "@/lib/supabase/server";
import { adminClient } from "@/lib/supabase/admin";

export default async function AdminDashboard() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  const [orders, registrations, cards, subscribers, prayer, speaking, testimonials] = await Promise.all([
    adminClient.from("orders").select("id", { count: "exact", head: true }),
    adminClient.from("event_registrations").select("id", { count: "exact", head: true }),
    adminClient.from("card_orders").select("id", { count: "exact", head: true }),
    adminClient.from("newsletter_subscribers").select("id", { count: "exact", head: true }),
    adminClient.from("prayer_requests").select("id", { count: "exact", head: true }),
    adminClient.from("speaking_inquiries").select("id", { count: "exact", head: true }),
    adminClient.from("testimonials").select("id", { count: "exact", head: true }).eq("approved", false),
  ]);

  const stats = [
    { label: "Orders", count: orders.count ?? 0, href: "/admin/orders" },
    { label: "Registrations", count: registrations.count ?? 0, href: "/admin/registrations" },
    { label: "Card Requests", count: cards.count ?? 0, href: "/admin/cards" },
    { label: "Subscribers", count: subscribers.count ?? 0, href: "/admin/subscribers" },
    { label: "Prayer Requests", count: prayer.count ?? 0, href: "/admin/prayer" },
    { label: "Speaking Inquiries", count: speaking.count ?? 0, href: "/admin/speaking" },
    { label: "Testimonials (pending)", count: testimonials.count ?? 0, href: "/admin/testimonials" },
  ];

  return (
    <>
      <div style={{ marginBottom: "2rem" }}>
        <p style={{ fontSize: "0.6rem", letterSpacing: "0.3em", textTransform: "uppercase", color: "#C58A32", marginBottom: "0.5rem" }}>
          Overview
        </p>
        <h1 style={{ fontSize: "1.5rem", fontWeight: 300, letterSpacing: "0.1em", textTransform: "uppercase", color: "#F5F4F3" }}>
          Dashboard
        </h1>
        <p style={{ fontSize: "0.75rem", color: "rgba(217,202,184,0.5)", marginTop: "0.25rem" }}>
          Signed in as {user?.email}
        </p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))", gap: "1rem" }}>
        {stats.map(({ label, count, href }) => (
          <a
            key={label}
            href={href}
            style={{
              display: "block",
              padding: "1.5rem",
              borderRadius: "0.75rem",
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(197,138,50,0.2)",
              textDecoration: "none",
            }}
          >
            <p style={{ fontSize: "2rem", fontWeight: 300, color: "#F5D58D", marginBottom: "0.5rem" }}>{count}</p>
            <p style={{ fontSize: "0.65rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "rgba(217,202,184,0.6)" }}>
              {label}
            </p>
          </a>
        ))}
      </div>
    </>
  );
}
