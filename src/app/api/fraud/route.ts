import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { action, graduate_id, tcid } = body;

    // Aadhaar Cross-check Automation (EPFO + ESIC) Stub
    if (action === "CROSS_CHECK_AADHAAR") {
      if (!graduate_id && !tcid) {
        return NextResponse.json({ error: "graduate_id or tcid required" }, { status: 400 });
      }

      // Simulate API latency
      await new Promise(resolve => setTimeout(resolve, 800));

      const hasEpfo = Math.random() > 0.8; // 20% chance of finding EPFO record
      const hasEsic = Math.random() > 0.9; // 10% chance of finding ESIC record

      let riskLevel = "LOW";
      let triggerRules = [];

      if (hasEpfo || hasEsic) {
        riskLevel = "HIGH";
        triggerRules.push("FR003"); // Fake employment
      }

      return NextResponse.json({
        success: true,
        checked_at: new Date().toISOString(),
        findings: {
          epfo_record_found: hasEpfo,
          esic_record_found: hasEsic,
          active_uan: hasEpfo ? "100293847562" : null,
          last_contribution: hasEpfo ? "May 2024" : null
        },
        risk_level: riskLevel,
        triggered_rules: triggerRules
      });
    }

    return NextResponse.json({ error: "Invalid action" }, { status: 400 });

  } catch (error) {
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
