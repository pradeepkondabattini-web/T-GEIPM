import { NextRequest, NextResponse } from "next/server";

// ============================================================
// INTEGRATION STUBS — /api/integrations/[service]
// Real API contracts for government integrations
// These stubs return realistic responses mirroring production
// ============================================================

// ── Aadhaar UIDAI OTP Stub ───────────────────────────────────
export async function POST(request: NextRequest, { params }: { params: { service: string } }) {
  const { service } = params;
  const body = await request.json();

  switch (service) {

    // ── UIDAI Aadhaar Verification ───────────────────────────
    case "aadhaar": {
      const { aadhaar_last4, otp, mode } = body;
      if (mode === "send_otp") {
        if (!aadhaar_last4 || aadhaar_last4.length !== 4) {
          return NextResponse.json({ success: false, error: "Invalid Aadhaar number" }, { status: 400 });
        }
        // Simulate OTP sent — production: UIDAI eKYC API
        return NextResponse.json({
          success: true, message: "OTP sent to registered mobile number",
          transaction_id: `UIDAI_${Date.now()}`,
          expires_in: 300, // 5 minutes
        });
      }
      if (mode === "verify_otp") {
        const validOtp = otp === "123456"; // Stub: any 6-digit OTP works in dev
        return NextResponse.json({
          success: validOtp,
          verified: validOtp,
          message: validOtp ? "Aadhaar verified successfully" : "Invalid OTP",
          // Production: returns encrypted aadhaar_xml with demographic data
          demographic: validOtp ? { name: "Demo User", dob: "01-01-1995", gender: "M", state: "Telangana" } : null,
        });
      }
      return NextResponse.json({ error: "Invalid mode" }, { status: 400 });
    }

    // ── EPFO Employment Verification ────────────────────────
    case "epfo": {
      const { uan, pan, aadhaar_hash } = body;
      if (!uan && !pan && !aadhaar_hash) {
        return NextResponse.json({ error: "Provide UAN, PAN or aadhaar_hash" }, { status: 400 });
      }
      // Stub: simulate no employment record for most users (honest demo)
      const hasRecord = Math.random() < 0.1; // 10% chance of having EPFO record
      return NextResponse.json({
        success: true,
        epfo_enrolled: hasRecord,
        record: hasRecord ? {
          uan: uan || "100234567890",
          employer_name: "Simulated Corp Ltd",
          date_of_joining: "2024-01-15",
          member_status: "ACTIVE",
        } : null,
        queried_at: new Date().toISOString(),
      });
    }

    // ── DigiLocker Document Fetch ────────────────────────────
    case "digilocker": {
      const { document_type, consent_token } = body;
      if (!consent_token) {
        return NextResponse.json({ error: "consent_token required" }, { status: 400 });
      }
      const docs: Record<string, object> = {
        degree_certificate: { type: "Degree Certificate", issuer: "Osmania University", year: 2024, valid: true },
        marksheet: { type: "Marksheet", issuer: "TSBIE", year: 2020, valid: true },
        aadhaar_card: { type: "Aadhaar Card", issuer: "UIDAI", valid: true },
        pan_card: { type: "PAN Card", issuer: "Income Tax Dept", valid: true },
      };
      return NextResponse.json({
        success: true,
        document: docs[document_type] || { type: document_type, valid: true },
        document_uri: `https://digilocker.gov.in/stub/${document_type}`,
        fetched_at: new Date().toISOString(),
      });
    }

    // ── SMS Gateway (MSG91/Twilio Stub) ─────────────────────
    case "sms": {
      const { mobile, message, template_id } = body;
      if (!mobile || !message) {
        return NextResponse.json({ error: "mobile and message required" }, { status: 400 });
      }
      console.log(`[SMS STUB] To: ${mobile} | Template: ${template_id} | Msg: ${message}`);
      return NextResponse.json({
        success: true,
        message_id: `MSG91_${Date.now()}`,
        status: "QUEUED",
        mobile,
        credits_used: 1,
        sent_at: new Date().toISOString(),
      });
    }

    // ── Email (AWS SES Stub) ─────────────────────────────────
    case "email": {
      const { to, subject, template_id, variables } = body;
      if (!to || !subject) {
        return NextResponse.json({ error: "to and subject required" }, { status: 400 });
      }
      console.log(`[EMAIL STUB] To: ${to} | Subject: ${subject} | Template: ${template_id}`);
      return NextResponse.json({
        success: true,
        message_id: `SES_${Date.now()}`,
        status: "SENT",
        to,
        sent_at: new Date().toISOString(),
      });
    }

    // ── PFMS Payment (Government Treasury Stub) ──────────────
    case "pfms": {
      const { beneficiary_account, ifsc, amount, reference_id } = body;
      if (!beneficiary_account || !amount) {
        return NextResponse.json({ error: "beneficiary_account and amount required" }, { status: 400 });
      }
      const success = Math.random() > 0.05; // 95% success rate
      return NextResponse.json({
        success,
        pfms_reference: success ? `PFMS${Date.now()}` : null,
        status: success ? "CREDIT_INITIATED" : "FAILED",
        amount,
        timestamp: new Date().toISOString(),
        failure_reason: success ? null : "Invalid IFSC code",
      });
    }

    default:
      return NextResponse.json({ error: `Unknown service: ${service}` }, { status: 404 });
  }
}

export async function GET(request: NextRequest, { params }: { params: { service: string } }) {
  return NextResponse.json({
    service: params.service,
    status: "AVAILABLE",
    environment: "STUB",
    note: "This is a development stub. Replace with real API credentials in production.",
  });
}
