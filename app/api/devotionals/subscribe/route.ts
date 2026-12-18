import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { adminClient } from "@/lib/supabase/admin";

const Schema = z.object({
  firstName: z.string().min(1).max(60),
  email: z.string().email(),
});

export async function POST(req: NextRequest) {
  try {
    const parsed = Schema.safeParse(await req.json());
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid request" }, { status: 400 });
    }

    const { firstName, email } = parsed.data;

    const { error } = await adminClient
      .from("devotional_subscribers")
      .upsert({ first_name: firstName, email }, { onConflict: "email", ignoreDuplicates: true });

    if (error) throw error;

    return NextResponse.json({ ok: true });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
