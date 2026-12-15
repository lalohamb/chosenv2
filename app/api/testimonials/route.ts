import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { adminClient } from "@/lib/supabase/admin";

const Schema = z.object({
  name: z.string().min(1).max(100),
  product: z.string().max(200).optional(),
  quote: z.string().min(10).max(2000),
});

export async function POST(req: NextRequest) {
  try {
    const parsed = Schema.safeParse(await req.json());
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid request" }, { status: 400 });
    }

    const { error } = await adminClient.from("testimonials").insert({
      name: parsed.data.name,
      product: parsed.data.product ?? null,
      quote: parsed.data.quote,
      approved: false,
    });

    if (error) throw error;

    return NextResponse.json({ ok: true });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
