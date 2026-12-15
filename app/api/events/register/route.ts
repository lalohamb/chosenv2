import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { adminClient } from "@/lib/supabase/admin";
import { sendEventRegistrationNotification } from "@/lib/email/resend";
import { events } from "@/data/events";

const Schema = z.object({
  eventId: z.string().min(1),
  firstName: z.string().min(1).max(100),
  lastName: z.string().min(1).max(100),
  email: z.string().email(),
  phone: z.string().max(30).optional(),
  attendees: z.number().int().min(1).max(10),
  dietaryNeeds: z.string().max(500).optional(),
  prayerRequest: z.string().max(2000).optional(),
});

const eventMap = new Map(events.map((e) => [e.id, e]));

export async function POST(req: NextRequest) {
  try {
    const parsed = Schema.safeParse(await req.json());
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid request" }, { status: 400 });
    }

    const data = parsed.data;
    const event = eventMap.get(data.eventId);
    if (!event) {
      return NextResponse.json({ error: "Unknown event" }, { status: 400 });
    }

    const { error } = await adminClient.from("event_registrations").insert({
      event_id: data.eventId,
      event_title: event.title,
      first_name: data.firstName,
      last_name: data.lastName,
      email: data.email,
      phone: data.phone ?? null,
      attendees: data.attendees,
      dietary_needs: data.dietaryNeeds ?? null,
      prayer_request: data.prayerRequest ?? null,
    });

    if (error) throw error;

    await sendEventRegistrationNotification({
      eventTitle: event.title,
      firstName: data.firstName,
      lastName: data.lastName,
      email: data.email,
      phone: data.phone,
      attendees: data.attendees,
      dietaryNeeds: data.dietaryNeeds,
      prayerRequest: data.prayerRequest,
    });

    return NextResponse.json({ ok: true });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
