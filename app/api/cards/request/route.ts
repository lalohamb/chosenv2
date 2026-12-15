import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { adminClient } from "@/lib/supabase/admin";
import { sendCardOrderNotification } from "@/lib/email/resend";

const Schema = z.object({
  yourName: z.string().min(1).max(100),
  yourEmail: z.string().email(),
  recipientName: z.string().min(1).max(100),
  occasion: z.string().min(1).max(100),
  relationship: z.string().min(1).max(100),
  whatTheyMeanToYou: z.string().min(1).max(3000),
  messageTheme: z.string().max(500).optional(),
  specialInstructions: z.string().max(1000).optional(),
});

export async function POST(req: NextRequest) {
  try {
    const parsed = Schema.safeParse(await req.json());
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid request" }, { status: 400 });
    }

    const data = parsed.data;

    const { error } = await adminClient.from("card_orders").insert({
      your_name: data.yourName,
      your_email: data.yourEmail,
      recipient_name: data.recipientName,
      occasion: data.occasion,
      relationship: data.relationship,
      what_they_mean: data.whatTheyMeanToYou,
      message_theme: data.messageTheme ?? null,
      special_instructions: data.specialInstructions ?? null,
    });

    if (error) throw error;

    await sendCardOrderNotification({
      yourName: data.yourName,
      yourEmail: data.yourEmail,
      recipientName: data.recipientName,
      occasion: data.occasion,
      relationship: data.relationship,
      whatTheyMean: data.whatTheyMeanToYou,
      messageTheme: data.messageTheme,
      specialInstructions: data.specialInstructions,
    });

    return NextResponse.json({ ok: true });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
