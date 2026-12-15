import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import Link from "next/link";

export const dynamic = "force-dynamic";

const nav = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/orders", label: "Orders" },
  { href: "/admin/registrations", label: "Registrations" },
  { href: "/admin/cards", label: "Card Requests" },
  { href: "/admin/subscribers", label: "Subscribers" },
  { href: "/admin/products", label: "Products" },
  { href: "/admin/events", label: "Events" },
  { href: "/admin/prayer", label: "Prayer Requests" },
  { href: "/admin/speaking", label: "Speaking" },
  { href: "/admin/testimonials", label: "Testimonials" },
];

const shell: React.CSSProperties = {
  minHeight: "100vh",
  background: "linear-gradient(160deg, #08080B 0%, #1a0e2a 100%)",
  fontFamily: "var(--font-montserrat)",
};

const sidebar: React.CSSProperties = {
  width: 220,
  borderRight: "1px solid rgba(197,138,50,0.15)",
  background: "rgba(255,255,255,0.02)",
  padding: "2rem 0",
  flexShrink: 0,
};

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/admin/login");

  return (
    <div style={{ ...shell, display: "flex" }}>
      <aside style={sidebar}>
        <div style={{ padding: "0 1.5rem 1.5rem", borderBottom: "1px solid rgba(197,138,50,0.1)", marginBottom: "1rem" }}>
          <p style={{ fontSize: "0.55rem", letterSpacing: "0.3em", textTransform: "uppercase", color: "#C58A32", marginBottom: "0.25rem" }}>
            Definitely-Chosen
          </p>
          <p style={{ fontSize: "0.75rem", color: "rgba(217,202,184,0.6)", letterSpacing: "0.1em", textTransform: "uppercase" }}>
            Admin
          </p>
        </div>
        <nav>
          {nav.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              style={{
                display: "block",
                padding: "0.6rem 1.5rem",
                fontSize: "0.75rem",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: "rgba(217,202,184,0.75)",
                textDecoration: "none",
              }}
            >
              {label}
            </Link>
          ))}
        </nav>
        <div style={{ position: "absolute", bottom: "1.5rem", padding: "0 1.5rem" }}>
          <p style={{ fontSize: "0.65rem", color: "rgba(217,202,184,0.35)" }}>{user.email}</p>
        </div>
      </aside>
      <main style={{ flex: 1, padding: "2rem", overflowX: "auto" }}>
        {children}
      </main>
    </div>
  );
}
