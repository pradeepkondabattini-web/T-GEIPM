import { NextResponse } from "next/server";

export async function GET() {
  // Simulated Workforce Intelligence Data
  const data = {
    industry_demand: [
      { sector: "Information Technology", demand_index: 92, growth_trend: "+14%" },
      { sector: "Manufacturing & Pharma", demand_index: 85, growth_trend: "+8%" },
      { sector: "Civil & Infrastructure", demand_index: 78, growth_trend: "+5%" },
      { sector: "Healthcare", demand_index: 88, growth_trend: "+11%" }
    ],
    skill_gaps: [
      { skill: "Cloud Architecture (AWS/Azure)", severity: "HIGH", supply: 2100, demand: 8500 },
      { skill: "Data Engineering", severity: "HIGH", supply: 1500, demand: 6200 },
      { skill: "Quality Assurance (Manual)", severity: "LOW", supply: 12000, demand: 4000 },
      { skill: "Supply Chain Logistics", severity: "MEDIUM", supply: 3400, demand: 5100 }
    ],
    recommendations: [
      "Launch specialized rapid-skilling program for Cloud Architecture in Tier-2 cities.",
      "Reduce intake for QA testing tracks in government institutions.",
      "Incentivize Healthcare vocational training in rural districts."
    ]
  };

  return NextResponse.json(data);
}
