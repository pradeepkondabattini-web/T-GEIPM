import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";

// ============================================================
// AUTH API ROUTES — /api/auth/*
// T-GEIP Authentication Service
// ============================================================

// In production: replace with actual DB queries via pg/prisma + Redis sessions
// All Aadhaar numbers are hashed via SHA-256 before storage

function hashAadhaar(aadhaar: string): string {
  return crypto.createHash("sha256").update(aadhaar + process.env.AADHAAR_SALT || "tgeip_salt_2024").digest("hex");
}

function hashPassword(password: string): string {
  // In production: use bcrypt with rounds=12
  return crypto.createHash("sha256").update(password + process.env.PASSWORD_SALT || "pwd_salt").digest("hex");
}

function generateTCID(): string {
  const year = new Date().getFullYear().toString().slice(-2);
  const rand = Math.floor(Math.random() * 999999999).toString().padStart(9, "0");
  return `TG${year}${rand}`;
}

function generateJWT(payload: object): string {
  // In production: use jose library with RS256 keys
  const header = Buffer.from(JSON.stringify({ alg: "HS256", typ: "JWT" })).toString("base64url");
  const body = Buffer.from(JSON.stringify({ ...payload, iat: Date.now(), exp: Date.now() + 900000 })).toString("base64url");
  const sig = crypto.createHmac("sha256", process.env.JWT_SECRET || "tgeip_jwt_secret_2024").update(`${header}.${body}`).digest("base64url");
  return `${header}.${body}.${sig}`;
}

// ============================================================
// POST /api/auth/login
// ============================================================
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email, password, otp, step } = body;

    if (!email || !password) {
      return NextResponse.json({ error: "Email and password required" }, { status: 400 });
    }

    // Step 1: Verify credentials → send OTP
    if (step === "login") {
      // Demo: accept any matching demo account
      const DEMO_ACCOUNTS = [
        { email: "graduate@demo.tgeip.gov.in", password: "Demo@1234", role: "GRADUATE", userId: "usr_grad_001" },
        { email: "employer@demo.tgeip.gov.in", password: "Demo@1234", role: "EMPLOYER", userId: "usr_emp_001" },
        { email: "institution@demo.tgeip.gov.in", password: "Demo@1234", role: "INSTITUTION", userId: "usr_inst_001" },
        { email: "insurance@demo.tgeip.gov.in", password: "Demo@1234", role: "INSURANCE", userId: "usr_ins_001" },
        { email: "admin@demo.tgeip.gov.in", password: "Demo@1234", role: "ADMIN", userId: "usr_admin_001" },
      ];

      const account = DEMO_ACCOUNTS.find(a => a.email === email && a.password === password);
      if (!account) {
        // Audit log: failed login attempt
        await createAuditLog({ action: "LOGIN_FAILED", entity: "AUTH", ipAddress: request.headers.get("x-forwarded-for") || "unknown" });
        return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
      }

      // Send OTP (in production: via SMS gateway / TOTP)
      const otpPayload = { userId: account.userId, email, step: "MFA_PENDING", sessionToken: crypto.randomBytes(16).toString("hex") };

      return NextResponse.json({
        success: true,
        message: "OTP sent to registered mobile number",
        sessionToken: otpPayload.sessionToken,
        maskedMobile: "+91 XXXXX X7890",
      });
    }

    // Step 2: Verify OTP → issue JWT
    if (step === "mfa") {
      if (!otp || otp.length !== 6) {
        return NextResponse.json({ error: "Invalid OTP format" }, { status: 400 });
      }

      // Demo: any 6-digit OTP accepted; production: validate TOTP
      const DEMO_ACCOUNTS = [
        { email: "graduate@demo.tgeip.gov.in", role: "GRADUATE", userId: "usr_grad_001", redirectTo: "/graduate/dashboard" },
        { email: "employer@demo.tgeip.gov.in", role: "EMPLOYER", userId: "usr_emp_001", redirectTo: "/employer/dashboard" },
        { email: "institution@demo.tgeip.gov.in", role: "INSTITUTION", userId: "usr_inst_001", redirectTo: "/institution/dashboard" },
        { email: "insurance@demo.tgeip.gov.in", role: "INSURANCE", userId: "usr_ins_001", redirectTo: "/insurance/dashboard" },
        { email: "admin@demo.tgeip.gov.in", role: "ADMIN", userId: "usr_admin_001", redirectTo: "/admin/dashboard" },
      ];

      const account = DEMO_ACCOUNTS.find(a => a.email === email);
      if (!account) return NextResponse.json({ error: "Session expired" }, { status: 401 });

      const accessToken = generateJWT({ userId: account.userId, role: account.role, email });
      const refreshToken = crypto.randomBytes(32).toString("hex");

      // Audit log: successful login
      await createAuditLog({ action: "LOGIN_SUCCESS", entity: "AUTH", entityId: account.userId, ipAddress: request.headers.get("x-forwarded-for") || "unknown" });

      const response = NextResponse.json({
        success: true,
        accessToken,
        user: { userId: account.userId, email, role: account.role, redirectTo: account.redirectTo },
      });

      // Set secure HTTP-only refresh token cookie
      response.cookies.set("refresh_token", refreshToken, {
        httpOnly: true, secure: process.env.NODE_ENV === "production",
        sameSite: "strict", maxAge: 7 * 24 * 60 * 60, path: "/",
      });

      return response;
    }

    return NextResponse.json({ error: "Invalid request" }, { status: 400 });

  } catch (error) {
    console.error("Auth login error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

// ============================================================
// Audit Log Helper (stub for DB write)
// ============================================================
async function createAuditLog(params: {
  action: string; entity: string; entityId?: string; ipAddress?: string;
}): Promise<void> {
  // In production: INSERT INTO audit_logs (action, entity, entity_id, ip_address, timestamp)
  console.log("[AUDIT]", { ...params, timestamp: new Date().toISOString() });
}
