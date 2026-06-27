import { NextResponse } from "next/server";

// Auto-redirect for portal roots
export async function GET() {
  return NextResponse.json({ status: "ok", service: "T-GEIP API", version: "1.0.0", timestamp: new Date().toISOString() });
}
