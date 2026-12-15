import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { adminClient } from "@/lib/supabase/admin";
import { sendSpeakingInquiryNotification } from "@/lib/email/resend";

const Schema = z.object({
  name: z.string().min(1).max(100),
  email: z.string().email(),
  phone: z.string().max(30).optional(),
  organization: z.string().max(200).optional(),
  eventType: z.string().max(100).optional(),
  eventDate: z.string().max(100).optional(),
  location: z.string().max(200).optional(),
  audienceSize: z.string().max(50).optional(),
  message: z.string().min(1).max(5000),
});

export async function POST(req: NextRequest) {
  try {
    const parsed = Schema.safeParse(await req.json());
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid request" }, { status: 400 });
    }

    const data = parsed.data;

    const { error } = await adminClient.from("speaking_inquiries").insert({
      name: data.name,
      email: data.email,
      phone: data.phone ?? null,
      organization: data.organization ?? null,
      event_type: data.eventType ?? null,
      event_date: data.eventDate ?? null,
      location: data.location ?? null,
      audience_size: data.audienceSize ?? null,
      message: data.message,
    });

    if (error) throw error;

    await sendSpeakingInquiryNotification(data);

    return NextResponse.json({ ok: true });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
