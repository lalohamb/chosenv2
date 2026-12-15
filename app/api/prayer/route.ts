import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { adminClient } from "@/lib/supabase/admin";
import { sendPrayerRequestNotification } from "@/lib/email/resend";

const Schema = z.object({
  name: z.string().min(1).max(100),
  email: z.string().email(),
  phone: z.string().max(30).optional(),
  request: z.string().min(1).max(5000),
});

export async function POST(req: NextRequest) {
  try {
    const parsed = Schema.safeParse(await req.json());
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid request" }, { status: 400 });
    }

    const data = parsed.data;

    const { error } = await adminClient.from("prayer_requests").insert({
      name: data.name,
      email: data.email,
      phone: data.phone ?? null,
      request: data.request,
      is_private: true,
    });

    if (error) throw error;

    await sendPrayerRequestNotification(data);

    return NextResponse.json({ ok: true });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
