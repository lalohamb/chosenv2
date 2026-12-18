import { Resend } from "resend";

function getResend() {
  const key = process.env.RESEND_API_KEY;
  if (!key) throw new Error("RESEND_API_KEY is not configured");
  return new Resend(key);
}

const FROM = "Definitely-Chosen Ministries <noreply@definitely-chosen.com>";
const OPERATOR = "latonya@definitely-chosen.com";

export async function sendContactNotification(data: {
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
}) {
  const resend = getResend();
  await resend.emails.send({
    from: FROM,
    to: OPERATOR,
    replyTo: data.email,
    subject: `Contact: ${data.subject} — ${data.name}`,
    text: `Name: ${data.name}\nEmail: ${data.email}\nPhone: ${data.phone || "—"}\nSubject: ${data.subject}\n\n${data.message}`,
  });
}

export async function sendEventRegistrationNotification(data: {
  eventTitle: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  attendees: number;
  dietaryNeeds?: string;
  prayerRequest?: string;
}) {
  const resend = getResend();
  await Promise.all([
    // Operator notification
    resend.emails.send({
      from: FROM,
      to: OPERATOR,
      subject: `New Registration: ${data.eventTitle} — ${data.firstName} ${data.lastName}`,
      text: `Event: ${data.eventTitle}\nName: ${data.firstName} ${data.lastName}\nEmail: ${data.email}\nPhone: ${data.phone || "—"}\nAttendees: ${data.attendees}\nDietary: ${data.dietaryNeeds || "—"}\nPrayer Request: ${data.prayerRequest || "—"}`,
    }),
    // Attendee confirmation
    resend.emails.send({
      from: FROM,
      to: data.email,
      subject: `You're registered — ${data.eventTitle}`,
      text: `Hi ${data.firstName},\n\nYou are registered for ${data.eventTitle}.\n\nAttendees: ${data.attendees}\nLocation details will be sent closer to the event.\n\nWe look forward to seeing you!\n\n— Definitely-Chosen Ministries`,
    }),
  ]);
}

export async function sendCardOrderNotification(data: {
  yourName: string;
  yourEmail: string;
  recipientName: string;
  occasion: string;
  relationship: string;
  whatTheyMean: string;
  messageTheme?: string;
  specialInstructions?: string;
}) {
  const resend = getResend();
  await Promise.all([
    // Operator notification
    resend.emails.send({
      from: FROM,
      to: OPERATOR,
      replyTo: data.yourEmail,
      subject: `Card Request: ${data.occasion} for ${data.recipientName} — from ${data.yourName}`,
      text: `From: ${data.yourName} (${data.yourEmail})\nRecipient: ${data.recipientName}\nRelationship: ${data.relationship}\nOccasion: ${data.occasion}\n\nWhat they mean:\n${data.whatTheyMean}\n\nTheme/Scripture: ${data.messageTheme || "—"}\nSpecial Instructions: ${data.specialInstructions || "—"}`,
    }),
    // Requester confirmation
    resend.emails.send({
      from: FROM,
      to: data.yourEmail,
      subject: "Card Request Received — Definitely-Chosen Ministries",
      text: `Hi ${data.yourName},\n\nYour greeting card request for ${data.recipientName} has been received.\n\nMinister Taylor will review your request and be in touch within 2–3 business days.\n\n— Definitely-Chosen Ministries`,
    }),
  ]);
}

export async function sendOrderConfirmation(data: {
  customerEmail: string;
  sessionId: string;
  amountTotal: number;
  items: { name: string; quantity: number; unitPrice: number }[];
}) {
  const resend = getResend();
  const itemLines = data.items
    .map((i) => `  ${i.name} x${i.quantity} — $${(i.unitPrice / 100).toFixed(2)}`)
    .join("\n");

  await Promise.all([
    // Customer confirmation
    resend.emails.send({
      from: FROM,
      to: data.customerEmail,
      subject: "Order Confirmed — Definitely-Chosen Ministries",
      text: `Thank you for your order!\n\nItems:\n${itemLines}\n\nTotal: $${(data.amountTotal / 100).toFixed(2)}\n\nYour order is being prepared with prayer and care. You will receive a shipping notification when your order is on its way.\n\n— Definitely-Chosen Ministries`,
    }),
    // Operator notification
    resend.emails.send({
      from: FROM,
      to: OPERATOR,
      subject: `New Order — $${(data.amountTotal / 100).toFixed(2)} — ${data.customerEmail}`,
      text: `Customer: ${data.customerEmail}\nSession: ${data.sessionId}\nTotal: $${(data.amountTotal / 100).toFixed(2)}\n\nItems:\n${itemLines}`,
    }),
  ]);
}

export async function sendPrayerRequestNotification(data: {
  name: string;
  email: string;
  phone?: string;
  request: string;
}) {
  const resend = getResend();
  await resend.emails.send({
    from: FROM,
    to: OPERATOR,
    replyTo: data.email,
    subject: `Prayer Request — ${data.name}`,
    text: `Name: ${data.name}\nEmail: ${data.email}\nPhone: ${data.phone || "\u2014"}\n\nRequest:\n${data.request}\n\n[CONFIDENTIAL — do not share without consent]`,
  });
}

export async function sendSpeakingInquiryNotification(data: {
  name: string;
  email: string;
  phone?: string;
  organization?: string;
  eventType?: string;
  eventDate?: string;
  location?: string;
  audienceSize?: string;
  message: string;
}) {
  const resend = getResend();
  await Promise.all([
    resend.emails.send({
      from: FROM,
      to: OPERATOR,
      replyTo: data.email,
      subject: `Speaking Inquiry — ${data.name}${data.organization ? ` / ${data.organization}` : ""}`,
      text: `Name: ${data.name}\nEmail: ${data.email}\nPhone: ${data.phone || "\u2014"}\nOrganization: ${data.organization || "\u2014"}\nEvent Type: ${data.eventType || "\u2014"}\nEvent Date: ${data.eventDate || "\u2014"}\nLocation: ${data.location || "\u2014"}\nAudience Size: ${data.audienceSize || "\u2014"}\n\nMessage:\n${data.message}`,
    }),
    resend.emails.send({
      from: FROM,
      to: data.email,
      subject: "Speaking Inquiry Received — Definitely-Chosen Ministries",
      text: `Hi ${data.name},\n\nThank you for your interest in booking Minister LaTonya Taylor. Your inquiry has been received and she will be in touch within 3\u20135 business days to discuss availability.\n\n\u2014 Definitely-Chosen Ministries`,
    }),
  ]);
}

export async function sendPrayerCardNotification(data: {
  senderName: string;
  senderEmail: string;
  senderPhone?: string;
  recipientName: string;
  relationship: string;
  deliveryMethod: string;
  recipientEmail?: string;
  recipientPhone?: string;
  recipientAddress?: string;
  recipientCity?: string;
  recipientState?: string;
  recipientZip?: string;
  prayerFocus: string;
  occasion?: string;
  whatTheyMeanToYou?: string;
  messageTheme?: string;
  personalMessage?: string;
  specialInstructions?: string;
}) {
  const resend = getResend();
  const deliveryLabel =
    data.deliveryMethod === "email" ? `Email: ${data.recipientEmail}` :
    data.deliveryMethod === "sms"   ? `SMS: ${data.recipientPhone}` :
    `Mail: ${data.recipientAddress}, ${data.recipientCity}, ${data.recipientState} ${data.recipientZip}`;

  await Promise.all([
    resend.emails.send({
      from: FROM,
      to: OPERATOR,
      replyTo: data.senderEmail,
      subject: `Prayer Card Request — for ${data.recipientName} via ${data.deliveryMethod.toUpperCase()} — from ${data.senderName}`,
      text: `From: ${data.senderName} (${data.senderEmail})\nPhone: ${data.senderPhone || "—"}\n\nRecipient: ${data.recipientName}\nRelationship: ${data.relationship}\nDelivery: ${deliveryLabel}\nOccasion: ${data.occasion || "—"}\n\nWhat they mean to sender:\n${data.whatTheyMeanToYou || "—"}\n\nPrayer Focus:\n${data.prayerFocus}\n\nMessage Theme/Scripture: ${data.messageTheme || "—"}\nPersonal Message: ${data.personalMessage || "—"}\nSpecial Instructions: ${data.specialInstructions || "—"}`,
    }),
    resend.emails.send({
      from: FROM,
      to: data.senderEmail,
      subject: `Prayer Card Request Received — Definitely-Chosen Ministries`,
      text: `Hi ${data.senderName},\n\nYour prayer card request for ${data.recipientName} has been received.\n\nMinister Taylor will prepare and send the prayer via ${data.deliveryMethod} within 2–3 business days.\n\n— Definitely-Chosen Ministries`,
    }),
  ]);
}

export async function sendDigitalDownloadEmail(data: {
  customerEmail: string;
  items: { name: string; downloadUrl: string }[];
}) {
  const resend = getResend();
  const links = data.items
    .map((i) => `  ${i.name}:\n  ${i.downloadUrl}`)
    .join("\n\n");

  await resend.emails.send({
    from: FROM,
    to: data.customerEmail,
    subject: "Your Downloads Are Ready — Definitely-Chosen Ministries",
    text: `Your digital purchase is ready!\n\nDownload links (expire in 24 hours):\n\n${links}\n\nThank you for your purchase. These prayers were recorded with you in mind.\n\n— Definitely-Chosen Ministries`,
  });
}
