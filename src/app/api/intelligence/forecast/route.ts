import { NextResponse } from "next/server";

export async function GET() {
  const data = {
    forecast_period: "Q3 2024 - Q2 2025",
    districts: [
      { name: "Hyderabad", projected_jobs: 45000, primary_sector: "IT & Services" },
      { name: "Rangareddy", projected_jobs: 22000, primary_sector: "Manufacturing" },
      { name: "Medchal-Malkajgiri", projected_jobs: 18000, primary_sector: "Pharma & Biotech" },
      { name: "Warangal Urban", projected_jobs: 8500, primary_sector: "IT (Tier 2)" },
      { name: "Karimnagar", projected_jobs: 6200, primary_sector: "Agri-Tech & Logistics" }
    ],
    statewide_growth_rate: "8.4%",
    ai_confidence_score: 0.89
  };

  return NextResponse.json(data);
}
