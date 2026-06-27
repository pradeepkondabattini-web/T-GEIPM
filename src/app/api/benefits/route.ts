import { NextRequest, NextResponse } from "next/server";

// ============================================================
// BENEFITS SERVICE — /api/benefits
// Eligibility check, enrollment, payment tracking
// ============================================================

interface BenefitEligibilityInput {
  graduate_id: string;
  tcid: string;
  graduation_year: number;
  cgpa?: number;
  employability_category: "HIGH" | "MEDIUM" | "LOW" | "AT_RISK";
  current_status: string;
  aadhaar_verified: boolean;
  domicile_verified: boolean;
  epfo_employed: boolean;
  existing_scheme_beneficiary: boolean;
  fraud_score: number;
}

interface EligibilityResult {
  is_eligible: boolean;
  recommended_plan: string | null;
  monthly_amount: number;
  duration_months: number;
  ineligibility_reasons: string[];
  checks_passed: { check: string; passed: boolean; note: string }[];
}

// Benefit Plans (matches benefit_plans table)
const BENEFIT_PLANS = {
  "SGS-2024": { name: "Standard Graduate Support", monthly_amount: 3000, duration_months: 12, categories: ["MEDIUM", "LOW", "AT_RISK"] },
  "AGS-2024": { name: "AT-Risk Graduate Support", monthly_amount: 4000, duration_months: 18, categories: ["AT_RISK"] },
  "HAT-2024": { name: "High Achiever Transition", monthly_amount: 5000, duration_months: 6, categories: ["HIGH"] },
};

// ============================================================
// ELIGIBILITY CHECKER
// ============================================================
function checkEligibility(input: BenefitEligibilityInput): EligibilityResult {
  const checks: { check: string; passed: boolean; note: string }[] = [];
  const ineligibilityReasons: string[] = [];

  // 1. Telangana domicile
  checks.push({ check: "Telangana Domicile", passed: input.domicile_verified, note: input.domicile_verified ? "Verified via Aadhaar" : "Domicile not verified" });
  if (!input.domicile_verified) ineligibilityReasons.push("Telangana domicile not verified");

  // 2. Aadhaar verified
  checks.push({ check: "Aadhaar Verification", passed: input.aadhaar_verified, note: input.aadhaar_verified ? "UIDAI OTP verified" : "Aadhaar OTP pending" });
  if (!input.aadhaar_verified) ineligibilityReasons.push("Aadhaar not verified");

  // 3. Graduated within last 2 years
  const currentYear = new Date().getFullYear();
  const yearsAgo = currentYear - input.graduation_year;
  const withinWindow = yearsAgo <= 2 && yearsAgo >= 0;
  checks.push({ check: "Graduation Window (≤2 years)", passed: withinWindow, note: `Graduated in ${input.graduation_year} (${yearsAgo}yr ago)` });
  if (!withinWindow) ineligibilityReasons.push("Graduated more than 2 years ago");

  // 4. Not currently employed
  checks.push({ check: "Not Currently Employed", passed: !input.epfo_employed, note: input.epfo_employed ? "EPFO record found" : "No EPFO/ESIC record" });
  if (input.epfo_employed) ineligibilityReasons.push("Currently employed per EPFO records");

  // 5. Not already a beneficiary of another scheme
  checks.push({ check: "Not in Another Scheme", passed: !input.existing_scheme_beneficiary, note: input.existing_scheme_beneficiary ? "Already enrolled in another scheme" : "No duplicate enrollment" });
  if (input.existing_scheme_beneficiary) ineligibilityReasons.push("Already enrolled in another government benefit scheme");

  // 6. Not high fraud risk
  const fraudOK = input.fraud_score < 60;
  checks.push({ check: "No Active Fraud Case", passed: fraudOK, note: fraudOK ? `Fraud score: ${input.fraud_score}/100` : `High fraud score: ${input.fraud_score}/100` });
  if (!fraudOK) ineligibilityReasons.push("Active fraud investigation in progress");

  // 7. Active job seeker
  const activeSeeker = ["ACTIVE_JOB_SEEKER", "NEW_GRADUATE", "BENEFIT_ELIGIBLE"].includes(input.current_status);
  checks.push({ check: "Active Job Seeker Status", passed: activeSeeker, note: `Status: ${input.current_status}` });
  if (!activeSeeker) ineligibilityReasons.push("Not in active job seeker status");

  const isEligible = ineligibilityReasons.length === 0;

  // Determine recommended plan
  let recommendedPlan: string | null = null;
  let monthlyAmount = 0;
  let durationMonths = 0;

  if (isEligible) {
    for (const [code, plan] of Object.entries(BENEFIT_PLANS)) {
      if (plan.categories.includes(input.employability_category)) {
        recommendedPlan = code;
        monthlyAmount = plan.monthly_amount;
        durationMonths = plan.duration_months;
        break;
      }
    }
  }

  return { is_eligible: isEligible, recommended_plan: recommendedPlan, monthly_amount: monthlyAmount, duration_months: durationMonths, ineligibility_reasons: ineligibilityReasons, checks_passed: checks };
}

// ============================================================
// POST /api/benefits/eligibility
// ============================================================
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    if (!body.graduate_id) return NextResponse.json({ error: "graduate_id required" }, { status: 400 });

    const result = checkEligibility(body as BenefitEligibilityInput);

    // Audit log
    console.log("[AUDIT] BENEFIT_ELIGIBILITY_CHECK", {
      graduate_id: body.graduate_id, tcid: body.tcid,
      is_eligible: result.is_eligible, plan: result.recommended_plan,
    });

    return NextResponse.json({ success: true, eligibility: result });
  } catch (error) {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

// ============================================================
// GET /api/benefits — Get benefit status for a graduate
// ============================================================
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const graduateId = searchParams.get("graduate_id");

  if (!graduateId) return NextResponse.json({ error: "graduate_id required" }, { status: 400 });

  // Mock response (production: JOIN beneficiaries + benefit_payments)
  return NextResponse.json({
    success: true,
    data: {
      beneficiary_id: "ben_001",
      graduate_id: graduateId,
      plan: BENEFIT_PLANS["SGS-2024"],
      plan_code: "SGS-2024",
      start_date: "2024-01-01",
      end_date: "2024-12-31",
      status: "ACTIVE",
      months_completed: 4,
      total_paid: 12000,
      next_payment_date: "2024-06-01",
      next_payment_amount: 3000,
      bank_account: "XXXX XXXX 4729",
      ifsc_code: "SBIN0020391",
    },
  });
}
