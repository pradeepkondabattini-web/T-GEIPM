import { NextRequest, NextResponse } from "next/server";

// ============================================================
// NOTIFICATIONS API — /api/notifications
// Handles multi-channel notification delivery
// ============================================================

export interface Notification {
  id: string;
  recipient_id: string;
  recipient_type: "GRADUATE" | "EMPLOYER" | "INSTITUTION" | "INSURANCE" | "ADMIN";
  channel: "EMAIL" | "SMS" | "PUSH" | "WHATSAPP";
  template_id: string;
  title: string;
  body: string;
  status: "PENDING" | "SENT" | "FAILED" | "READ";
  created_at: string;
  sent_at?: string;
}

// Mock notification store (production: DB table + BullMQ queue)
const notifications: Notification[] = [
  {
    id: "ntf_001", recipient_id: "grad_001", recipient_type: "GRADUATE",
    channel: "EMAIL", template_id: "BENEFIT_PAYMENT", title: "Benefit Payment Processed",
    body: "Your monthly benefit of ₹3,000 has been processed for June 2024.",
    status: "SENT", created_at: new Date().toISOString(),
  },
  {
    id: "ntf_002", recipient_id: "grad_001", recipient_type: "GRADUATE",
    channel: "SMS", template_id: "JOB_MATCH", title: "New Job Match",
    body: "Cyient Ltd posted a role matching 94% to your profile. Apply now on T-GEIP.",
    status: "SENT", created_at: new Date().toISOString(),
  },
];

// ── GET /api/notifications?recipient_id=xxx ─────────────────
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const recipientId = searchParams.get("recipient_id");
  const status = searchParams.get("status");

  let data = [...notifications];
  if (recipientId) data = data.filter(n => n.recipient_id === recipientId);
  if (status) data = data.filter(n => n.status === status);

  return NextResponse.json({
    success: true,
    count: data.length,
    notifications: data.sort((a, b) => b.created_at.localeCompare(a.created_at)),
  });
}

// ── POST /api/notifications — Send a notification ───────────
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { recipient_id, recipient_type, channel, title, body: msgBody, template_id } = body;

    if (!recipient_id || !title || !msgBody) {
      return NextResponse.json({ error: "recipient_id, title, and body are required" }, { status: 400 });
    }

    const notification: Notification = {
      id: `ntf_${Date.now()}`,
      recipient_id,
      recipient_type: recipient_type || "GRADUATE",
      channel: channel || "EMAIL",
      template_id: template_id || "CUSTOM",
      title,
      body: msgBody,
      status: "SENT",
      created_at: new Date().toISOString(),
      sent_at: new Date().toISOString(),
    };

    notifications.push(notification);

    // Production: enqueue to BullMQ → delivery worker picks up by channel
    // SMS worker → MSG91/Twilio
    // Email worker → AWS SES / SendGrid
    // WhatsApp worker → WhatsApp Business API
    // Push worker → FCM / APNs

    console.log(`[NOTIFICATION] ${channel} → ${recipient_id}: ${title}`);

    return NextResponse.json({ success: true, notification });
  } catch (error) {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

// ── PATCH /api/notifications?id=xxx — Mark as read ──────────
export async function PATCH(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");
  const notif = notifications.find(n => n.id === id);
  if (!notif) return NextResponse.json({ error: "Not found" }, { status: 404 });
  notif.status = "READ";
  return NextResponse.json({ success: true, notification: notif });
}
