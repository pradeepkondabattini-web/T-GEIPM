import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { report_type, format, date_range } = body;

    if (!report_type || !format) {
      return NextResponse.json({ error: "Missing parameters" }, { status: 400 });
    }

    // Simulate PDF/CSV generation delay
    await new Promise(resolve => setTimeout(resolve, 1500));

    return NextResponse.json({
      success: true,
      message: `Report ${report_type} generated successfully in ${format} format.`,
      download_url: `https://storage.tgeip.gov.in/reports/temp_${Date.now()}.${format.toLowerCase()}`,
      generated_at: new Date().toISOString(),
      size_bytes: Math.floor(Math.random() * 5000000) + 1000000
    });
  } catch (error) {
    return NextResponse.json({ error: "Generation failed" }, { status: 500 });
  }
}
