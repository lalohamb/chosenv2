import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { adminClient } from "@/lib/supabase/admin";
import { sendPrayerCardNotification } from "@/lib/email/resend";

const sharedFields = {
  senderName: z.string().min(1).max(100),
  senderEmail: z.string().email(),
  senderPhone: z.string().max(30).optional(),
  recipientName: z.string().min(1).max(100),
  relationship: z.string().min(1).max(100),
  prayerFocus: z.string().min(1).max(2000),
  occasion: z.string().max(100).optional(),
  whatTheyMeanToYou: z.string().max(3000).optional(),
  messageTheme: z.string().max(500).optional(),
  personalMessage: z.string().max(1000).optional(),
  specialInstructions: z.string().max(1000).optional(),
};

const Schema = z.discriminatedUnion("deliveryMethod", [
  z.object({ deliveryMethod: z.literal("email"), recipientEmail: z.string().email(), ...sharedFields }),
  z.object({ deliveryMethod: z.literal("sms"),   recipientPhone: z.string().min(7).max(30), ...sharedFields }),
  z.object({
    deliveryMethod: z.literal("mail"),
    recipientAddress: z.string().min(1).max(200),
    recipientCity: z.string().min(1).max(100),
    recipientState: z.string().min(1).max(50),
    recipientZip: z.string().min(1).max(20),
    ...sharedFields,
  }),
]);

export async function POST(req: NextRequest) {
  try {
    const parsed = Schema.safeParse(await req.json());
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid request" }, { status: 400 });
    }

    const d = parsed.data;

    const { error } = await adminClient.from("prayer_card_requests").insert({
      sender_name: d.senderName,
      sender_email: d.senderEmail,
      sender_phone: d.senderPhone ?? null,
      recipient_name: d.recipientName,
      relationship: d.relationship,
      delivery_method: d.deliveryMethod,
      recipient_email: d.deliveryMethod === "email" ? d.recipientEmail : null,
      recipient_phone: d.deliveryMethod === "sms" ? d.recipientPhone : null,
      recipient_address: d.deliveryMethod === "mail" ? d.recipientAddress : null,
      recipient_city: d.deliveryMethod === "mail" ? d.recipientCity : null,
      recipient_state: d.deliveryMethod === "mail" ? d.recipientState : null,
      recipient_zip: d.deliveryMethod === "mail" ? d.recipientZip : null,
      prayer_focus: d.prayerFocus,
      personal_message: d.personalMessage ?? null,
    });

    if (error) throw error;

    await sendPrayerCardNotification({
      senderName: d.senderName,
      senderEmail: d.senderEmail,
      senderPhone: d.senderPhone,
      recipientName: d.recipientName,
      relationship: d.relationship,
      deliveryMethod: d.deliveryMethod,
      recipientEmail: d.deliveryMethod === "email" ? d.recipientEmail : undefined,
      recipientPhone: d.deliveryMethod === "sms" ? d.recipientPhone : undefined,
      recipientAddress: d.deliveryMethod === "mail" ? d.recipientAddress : undefined,
      recipientCity: d.deliveryMethod === "mail" ? d.recipientCity : undefined,
      recipientState: d.deliveryMethod === "mail" ? d.recipientState : undefined,
      recipientZip: d.deliveryMethod === "mail" ? d.recipientZip : undefined,
      prayerFocus: d.prayerFocus,
      occasion: d.occasion,
      whatTheyMeanToYou: d.whatTheyMeanToYou,
      messageTheme: d.messageTheme,
      personalMessage: d.personalMessage,
      specialInstructions: d.specialInstructions,
    });

    return NextResponse.json({ ok: true });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
