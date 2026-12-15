import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export default async function AdminDashboard() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) redirect("/admin/login");

  return (
    <div
      className="min-h-screen flex items-center justify-center px-4"
      style={{ background: "linear-gradient(160deg, #08080B 0%, #41204F 60%, #08080B 100%)" }}
    >
      <div className="text-center">
        <p
          className="text-[0.6rem] tracking-[0.3em] uppercase mb-3"
          style={{ color: "#C58A32", fontFamily: "var(--font-montserrat)" }}
        >
          Definitely-Chosen Ministries
        </p>
        <h1
          className="text-2xl font-light tracking-[0.1em] uppercase text-[#F5F4F3] mb-2"
          style={{ fontFamily: "var(--font-montserrat)" }}
        >
          Admin Dashboard
        </h1>
        <p
          className="text-[0.82rem] mb-8"
          style={{ color: "rgba(217,202,184,0.7)", fontFamily: "var(--font-montserrat)" }}
        >
          Signed in as <strong style={{ color: "#F5D58D" }}>{user.email}</strong>
        </p>
        <p
          className="text-[0.75rem]"
          style={{ color: "rgba(217,202,184,0.4)", fontFamily: "var(--font-montserrat)" }}
        >
          Full dashboard coming in M2.
        </p>
      </div>
    </div>
  );
}
