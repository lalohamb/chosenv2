import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { adminClient } from "@/lib/supabase/admin";
import { createClient } from "@/lib/supabase/server";

const Schema = z.object({
  title: z.string().min(1).max(200),
  subtitle: z.string().max(200).optional(),
  date: z.string().min(1),
  time: z.string().min(1),
  location: z.string().min(1).max(200),
  address: z.string().min(1).max(500),
  description: z.string().min(1).max(3000),
  is_free: z.boolean(),
  price: z.number().min(0).optional().nullable(),
  capacity: z.number().int().positive(),
  active: z.boolean().optional(),
});

async function requireAdmin() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error("Unauthorized");
}

export async function GET() {
  const { data, error } = await adminClient
    .from("events")
    .select("*")
    .order("date");
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(data);
}

export async function PATCH(req: NextRequest) {
  try {
    await requireAdmin();
    const { id, ...fields } = await req.json();
    if (!id) return NextResponse.json({ error: "id required" }, { status: 400 });

    const parsed = Schema.partial().safeParse(fields);
    if (!parsed.success) return NextResponse.json({ error: "Invalid data" }, { status: 400 });

    const { error } = await adminClient
      .from("events")
      .update({ ...parsed.data, updated_at: new Date().toISOString() })
      .eq("id", id);

    if (error) throw error;
    return NextResponse.json({ ok: true });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Error";
    return NextResponse.json({ error: message }, { status: err instanceof Error && err.message === "Unauthorized" ? 401 : 500 });
  }
}
