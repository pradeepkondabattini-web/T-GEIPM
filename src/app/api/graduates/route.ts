import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";

// ============================================================
// GRADUATES API — /api/graduates
// T-GEIP Graduate Service
// ============================================================

// Mock data store (in production: PostgreSQL via pg/Prisma)
const GRADUATES_STORE = [
  {
    graduate_id: "grad_001",
    user_id: "usr_grad_001",
    tcid: "TG24738291847",
    first_name: "Ravi",
    last_name: "Kumar",
    gender: "MALE",
    dob: "2001-05-15",
    mobile: "+91 9876543210",
    email: "ravi.kumar@email.com",
    district: "Hyderabad",
    degree: "B.Tech",
    specialization: "Computer Science",
    institution: "Osmania University",
    graduation_year: 2024,
    cgpa: 7.8,
    employability_score: 72,
    employability_category: "HIGH",
    current_status: "ACTIVE_JOB_SEEKER",
    aadhaar_verified: true,
    skills: ["Python", "JavaScript", "SQL", "React.js", "Communication"],
    certifications: [
      { name: "Google Python Certificate", provider: "Google", issued: "2023-08" },
      { name: "AWS Cloud Practitioner", provider: "Amazon", issued: "2023-11" },
    ],
    created_at: "2024-01-15T09:00:00Z",
  },
];

// ============================================================
// GET /api/graduates — List graduates (admin)
// GET /api/graduates?id=xxx — Get specific graduate
// ============================================================
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");
    const status = searchParams.get("status");
    const district = searchParams.get("district");
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "20");

    if (id) {
      const graduate = GRADUATES_STORE.find(g => g.graduate_id === id || g.tcid === id);
      if (!graduate) return NextResponse.json({ error: "Graduate not found" }, { status: 404 });
      return NextResponse.json({ success: true, data: graduate });
    }

    // Filter and paginate
    let filtered = [...GRADUATES_STORE];
    if (status) filtered = filtered.filter(g => g.current_status === status);
    if (district) filtered = filtered.filter(g => g.district === district);

    const total = filtered.length;
    const paginated = filtered.slice((page - 1) * limit, page * limit);

    return NextResponse.json({
      success: true,
      data: paginated,
      pagination: { total, page, limit, pages: Math.ceil(total / limit) },
    });
  } catch (error) {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

// ============================================================
// POST /api/graduates — Register new graduate
// ============================================================
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validate required fields
    const required = ["firstName", "lastName", "mobile", "degree", "institution", "graduationYear"];
    for (const field of required) {
      if (!body[field]) return NextResponse.json({ error: `${field} is required` }, { status: 400 });
    }

    // Hash Aadhaar if provided — NEVER store plaintext
    let aadhaarHash: string | null = null;
    if (body.aadhaar) {
      const cleaned = body.aadhaar.replace(/\s/g, "");
      if (!/^\d{12}$/.test(cleaned)) {
        return NextResponse.json({ error: "Invalid Aadhaar number format" }, { status: 400 });
      }
      aadhaarHash = crypto.createHash("sha256")
        .update(cleaned + (process.env.AADHAAR_SALT || "tgeip_aadhaar_salt_2024"))
        .digest("hex");
    }

    // Check duplicate Aadhaar
    if (aadhaarHash) {
      const duplicate = GRADUATES_STORE.find(g => (g as any).aadhaar_hash === aadhaarHash);
      if (duplicate) {
        return NextResponse.json({ error: "Aadhaar already registered. Contact helpdesk." }, { status: 409 });
      }
    }

    // Generate TCID
    const year = new Date().getFullYear().toString().slice(-2);
    const tcid = `TG${year}${Math.floor(Math.random() * 999999999).toString().padStart(9, "0")}`;

    const newGraduate = {
      graduate_id: `grad_${Date.now()}`,
      user_id: `usr_${Date.now()}`,
      tcid,
      first_name: body.firstName,
      last_name: body.lastName,
      gender: body.gender || null,
      dob: body.dob || null,
      mobile: body.mobile,
      email: body.email || null,
      district: body.district || null,
      address: body.address || null,
      degree: body.degree,
      specialization: body.specialization || null,
      institution: body.institution,
      graduation_year: parseInt(body.graduationYear),
      cgpa: body.cgpa ? parseFloat(body.cgpa) : null,
      aadhaar_hash: aadhaarHash,   // Stored as hash
      aadhaar_verified: false,
      employability_score: 0,
      employability_category: "AT_RISK",
      current_status: "NEW_GRADUATE",
      skills: [],
      certifications: [],
      created_at: new Date().toISOString(),
    };

    GRADUATES_STORE.push(newGraduate as any);

    // Audit log
    console.log("[AUDIT] GRADUATE_REGISTERED", { tcid, district: body.district, degree: body.degree });

    return NextResponse.json({
      success: true,
      message: "Graduate registered successfully",
      data: {
        tcid: newGraduate.tcid,
        graduate_id: newGraduate.graduate_id,
        current_status: newGraduate.current_status,
      },
    }, { status: 201 });

  } catch (error) {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

// ============================================================
// PATCH /api/graduates — Update graduate profile
// ============================================================
export async function PATCH(request: NextRequest) {
  try {
    const body = await request.json();
    const { graduate_id, ...updates } = body;

    if (!graduate_id) return NextResponse.json({ error: "graduate_id required" }, { status: 400 });

    const idx = GRADUATES_STORE.findIndex(g => g.graduate_id === graduate_id);
    if (idx === -1) return NextResponse.json({ error: "Graduate not found" }, { status: 404 });

    // Remove sensitive fields from updates
    const { aadhaar, aadhaar_hash, ...safeUpdates } = updates;

    GRADUATES_STORE[idx] = { ...GRADUATES_STORE[idx], ...safeUpdates };

    // Trigger re-computation of employability score
    const updatedScore = computeEmployabilityScore(GRADUATES_STORE[idx] as any);
    GRADUATES_STORE[idx].employability_score = updatedScore.overall;
    GRADUATES_STORE[idx].employability_category = updatedScore.category as any;

    return NextResponse.json({
      success: true,
      data: {
        graduate_id,
        employability_score: updatedScore.overall,
        employability_category: updatedScore.category,
      },
    });
  } catch (error) {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

// ============================================================
// EMPLOYABILITY SCORING ENGINE
// Rule-based, auditable (no black-box ML)
// ============================================================
export function computeEmployabilityScore(graduate: {
  cgpa?: number | null;
  skills?: string[];
  certifications?: { name: string }[];
  first_name: string;
  email?: string | null;
  mobile?: string;
  district?: string | null;
}): { overall: number; academic: number; skills: number; assessment: number; profile: number; category: string; breakdown: Record<string, number> } {

  const breakdown: Record<string, number> = {};

  // 1. ACADEMIC SCORE (max 40 points)
  let academicScore = 0;
  if (graduate.cgpa) {
    if (graduate.cgpa >= 9.0) academicScore = 40;
    else if (graduate.cgpa >= 8.0) academicScore = 36;
    else if (graduate.cgpa >= 7.0) academicScore = 32;
    else if (graduate.cgpa >= 6.0) academicScore = 26;
    else if (graduate.cgpa >= 5.0) academicScore = 20;
    else academicScore = 12;
  }
  breakdown.academic = academicScore;

  // 2. SKILLS & CERTIFICATIONS (max 30 points)
  let skillScore = 0;
  const skills = graduate.skills || [];
  // 1 point per skill, max 15 points
  skillScore += Math.min(skills.length * 1.5, 15);
  // Certification bonus: 3 points each, max 15
  const certs = graduate.certifications || [];
  skillScore += Math.min(certs.length * 3, 15);
  skillScore = Math.min(Math.round(skillScore), 30);
  breakdown.skills = skillScore;

  // 3. ASSESSMENT SCORE (max 20 points) — placeholder
  const assessmentScore = 14; // Will be computed from assessment_results table
  breakdown.assessment = assessmentScore;

  // 4. PROFILE COMPLETENESS (max 10 points)
  let profileScore = 0;
  if (graduate.first_name) profileScore += 1;
  if (graduate.email) profileScore += 1;
  if (graduate.mobile) profileScore += 1;
  if (graduate.district) profileScore += 1;
  if (graduate.cgpa) profileScore += 2;
  if (skills.length >= 3) profileScore += 2;
  if (certs.length >= 1) profileScore += 2;
  breakdown.profile = profileScore;

  // TOTAL
  const overall = academicScore + skillScore + assessmentScore + profileScore;

  // Category
  let category: string;
  if (overall >= 70) category = "HIGH";
  else if (overall >= 50) category = "MEDIUM";
  else if (overall >= 30) category = "LOW";
  else category = "AT_RISK";

  return { overall, academic: academicScore, skills: skillScore, assessment: assessmentScore, profile: profileScore, category, breakdown };
}
