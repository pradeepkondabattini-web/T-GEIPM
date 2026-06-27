import { NextRequest, NextResponse } from "next/server";

// ============================================================
// FRAUD DETECTION ENGINE — /api/fraud/detect
// Rule-based fraud detection with configurable rules
// ============================================================

interface FraudInput {
  graduate_id: string;
  tcid: string;
  aadhaar_hash: string;
  mobile: string;
  institution: string;
  graduation_year: number;
  benefit_claims?: { plan_id: string; start_date: string }[];
  epfo_records?: { employer: string; joining_date: string }[];
  applications_today?: number;
  profile_submission_date?: string;
  document_hashes?: string[];
}

interface FraudRuleResult {
  rule_code: string;
  rule_name: string;
  triggered: boolean;
  severity: "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";
  score_contribution: number;
  details: string;
}

interface FraudDetectionResult {
  graduate_id: string;
  tcid: string;
  fraud_score: number;
  risk_level: "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";
  is_flagged: boolean;
  triggered_rules: FraudRuleResult[];
  recommendation: string;
  assessed_at: string;
}

// ============================================================
// FRAUD DETECTION RULES ENGINE
// ============================================================
function detectFraud(input: FraudInput): FraudDetectionResult {
  const triggeredRules: FraudRuleResult[] = [];
  let totalScore = 0;

  // In production: fetch all active rules from fraud_rules table and cross-check DB

  // FR001: Duplicate Aadhaar Hash
  // Check if same aadhaar_hash exists for different user_ids
  const duplicateAadhaar = false; // In production: SELECT COUNT(*) FROM users WHERE aadhaar_hash=$1 AND user_id != $2
  triggeredRules.push({
    rule_code: "FR001",
    rule_name: "Duplicate Aadhaar Hash",
    triggered: duplicateAadhaar,
    severity: "CRITICAL",
    score_contribution: duplicateAadhaar ? 100 : 0,
    details: duplicateAadhaar ? "Aadhaar hash matches another registered user" : "Unique Aadhaar — OK",
  });
  if (duplicateAadhaar) totalScore += 100;

  // FR002: Multiple Benefit Enrollment
  const multipleBenefits = (input.benefit_claims || []).length > 1;
  triggeredRules.push({
    rule_code: "FR002",
    rule_name: "Multiple Benefit Enrollment",
    triggered: multipleBenefits,
    severity: "HIGH",
    score_contribution: multipleBenefits ? 80 : 0,
    details: multipleBenefits ? `Found ${input.benefit_claims!.length} active benefit plans` : "Single benefit plan — OK",
  });
  if (multipleBenefits) totalScore += 80;

  // FR003: Employment While on Benefits
  const hasEpfoRecord = (input.epfo_records || []).length > 0;
  triggeredRules.push({
    rule_code: "FR003",
    rule_name: "Employment While on Benefits",
    triggered: hasEpfoRecord,
    severity: "HIGH",
    score_contribution: hasEpfoRecord ? 90 : 0,
    details: hasEpfoRecord ? `EPFO record found: ${input.epfo_records![0].employer}` : "No EPFO record — OK",
  });
  if (hasEpfoRecord) totalScore += 90;

  // FR005: Backdated Graduation
  const currentYear = new Date().getFullYear();
  const isBackdated = input.graduation_year < 2020 || input.graduation_year > currentYear;
  triggeredRules.push({
    rule_code: "FR005",
    rule_name: "Backdated Graduation",
    triggered: isBackdated,
    severity: "MEDIUM",
    score_contribution: isBackdated ? 50 : 0,
    details: isBackdated ? `Graduation year ${input.graduation_year} is suspicious` : "Graduation year valid",
  });
  if (isBackdated) totalScore += 50;

  // FR006: Multiple Applications Same Day
  const tooManyApps = (input.applications_today || 0) > 20;
  triggeredRules.push({
    rule_code: "FR006",
    rule_name: "Excessive Applications",
    triggered: tooManyApps,
    severity: "LOW",
    score_contribution: tooManyApps ? 20 : 0,
    details: tooManyApps ? `${input.applications_today} applications today (threshold: 20)` : "Application rate normal",
  });
  if (tooManyApps) totalScore += 20;

  // FR009: Rapid Profile Submission (profile created and benefit claimed within 24 hours)
  let rapidSubmission = false;
  if (input.profile_submission_date) {
    const submittedAt = new Date(input.profile_submission_date);
    const hoursSince = (Date.now() - submittedAt.getTime()) / (1000 * 60 * 60);
    rapidSubmission = hoursSince < 2; // Profile + claim within 2 hours
  }
  triggeredRules.push({
    rule_code: "FR009",
    rule_name: "Rapid Benefit Claim After Registration",
    triggered: rapidSubmission,
    severity: "MEDIUM",
    score_contribution: rapidSubmission ? 40 : 0,
    details: rapidSubmission ? "Benefit claimed within 2 hours of registration" : "Claim timing normal",
  });
  if (rapidSubmission) totalScore += 40;

  // Cap score at 100
  const finalScore = Math.min(totalScore, 100);

  // Risk level
  let riskLevel: "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";
  if (finalScore >= 80) riskLevel = "CRITICAL";
  else if (finalScore >= 60) riskLevel = "HIGH";
  else if (finalScore >= 30) riskLevel = "MEDIUM";
  else riskLevel = "LOW";

  const isFlagged = finalScore >= 30;

  let recommendation = "";
  if (riskLevel === "CRITICAL") recommendation = "BLOCK_IMMEDIATELY: Suspend all benefits and escalate to fraud investigation team.";
  else if (riskLevel === "HIGH") recommendation = "MANUAL_REVIEW: Pause benefits pending human verification.";
  else if (riskLevel === "MEDIUM") recommendation = "ENHANCED_MONITORING: Flag for periodic review. Send verification notice.";
  else recommendation = "NO_ACTION: Profile appears legitimate. Continue normal processing.";

  return {
    graduate_id: input.graduate_id,
    tcid: input.tcid,
    fraud_score: finalScore,
    risk_level: riskLevel,
    is_flagged: isFlagged,
    triggered_rules: triggeredRules.filter(r => r.triggered),
    recommendation,
    assessed_at: new Date().toISOString(),
  };
}

// ============================================================
// POST /api/fraud/detect
// ============================================================
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    if (!body.graduate_id || !body.tcid) {
      return NextResponse.json({ error: "graduate_id and tcid required" }, { status: 400 });
    }

    const result = detectFraud(body as FraudInput);

    // In production:
    // 1. INSERT INTO fraud_cases if is_flagged
    // 2. INSERT INTO audit_logs
    // 3. Trigger notification to fraud team if HIGH/CRITICAL
    // 4. Update graduates.fraud_flag

    if (result.is_flagged) {
      console.log(`[FRAUD ALERT] ${result.tcid} | Score: ${result.fraud_score} | Risk: ${result.risk_level}`);
    }

    return NextResponse.json({ success: true, result });

  } catch (error) {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

// ============================================================
// GET /api/fraud/detect?tcid=xxx — Get fraud status
// ============================================================
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const tcid = searchParams.get("tcid");
  if (!tcid) return NextResponse.json({ error: "tcid required" }, { status: 400 });

  // Mock: return pre-computed fraud score
  return NextResponse.json({
    success: true,
    tcid,
    fraud_score: 0,
    risk_level: "LOW",
    is_flagged: false,
    last_checked: new Date().toISOString(),
  });
}
