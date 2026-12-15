import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { adminClient } from "@/lib/supabase/admin";

const Schema = z.object({
  email: z.string().email(),
});

export async function POST(req: NextRequest) {
  try {
    const parsed = Schema.safeParse(await req.json());
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid email" }, { status: 400 });
    }

    const { email } = parsed.data;

    // Upsert — ignore duplicate (unique constraint on email)
    const { error } = await adminClient
      .from("newsletter_subscribers")
      .upsert({ email, source: "website" }, { onConflict: "email", ignoreDuplicates: true });

    if (error) throw error;

    // MailerLite sync — best-effort, non-blocking
    const mailerKey = process.env.MAILER_API_KEY;
    if (mailerKey) {
      fetch("https://connect.mailerlite.com/api/subscribers", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${mailerKey}`,
        },
        body: JSON.stringify({ email }),
      }).catch(() => {/* non-blocking */});
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
