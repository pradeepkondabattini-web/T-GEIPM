import { NextRequest, NextResponse } from "next/server";

// ============================================================
// JOB MATCHING AI ENGINE — /api/jobs/match
// Rule-based, auditable job recommendation algorithm
// ============================================================

interface Graduate {
  graduate_id: string;
  tcid: string;
  skills: string[];
  district: string;
  degree: string;
  specialization: string;
  graduation_year: number;
  cgpa: number;
  employability_score: number;
  preferred_industry?: string;
  expected_salary_min?: number;
  expected_salary_max?: number;
}

interface Job {
  job_id: string;
  title: string;
  company: string;
  district: string;
  industry: string;
  required_skills: string[];
  preferred_skills: string[];
  salary_min: number;
  salary_max: number;
  min_qualification: string;
  experience_min: number;
  experience_max: number;
  status: string;
}

interface MatchResult {
  job_id: string;
  title: string;
  company: string;
  match_score: number;
  match_breakdown: {
    skill_match: number;
    location_match: number;
    salary_match: number;
    qualification_match: number;
    industry_match: number;
  };
  matched_skills: string[];
  missing_skills: string[];
  recommended: boolean;
}

// Mock job pool (in production: SELECT from jobs WHERE status='ACTIVE')
const JOBS_POOL: Job[] = [
  {
    job_id: "job_001",
    title: "Junior Software Developer",
    company: "Cyient Ltd",
    district: "Rangareddy",
    industry: "IT",
    required_skills: ["Python", "JavaScript", "SQL"],
    preferred_skills: ["React.js", "Node.js"],
    salary_min: 400000, salary_max: 600000,
    min_qualification: "B.Tech",
    experience_min: 0, experience_max: 2,
    status: "ACTIVE",
  },
  {
    job_id: "job_002",
    title: "Data Analyst",
    company: "TCS",
    district: "Hyderabad",
    industry: "IT",
    required_skills: ["SQL", "Excel", "Data Analysis"],
    preferred_skills: ["Python", "Tableau", "Power BI"],
    salary_min: 350000, salary_max: 500000,
    min_qualification: "B.Sc",
    experience_min: 0, experience_max: 1,
    status: "ACTIVE",
  },
  {
    job_id: "job_003",
    title: "Python Developer",
    company: "Infosys BPM",
    district: "Hyderabad",
    industry: "IT",
    required_skills: ["Python", "REST API", "PostgreSQL"],
    preferred_skills: ["Django", "Flask", "Docker"],
    salary_min: 300000, salary_max: 450000,
    min_qualification: "B.Tech",
    experience_min: 0, experience_max: 2,
    status: "ACTIVE",
  },
  {
    job_id: "job_004",
    title: "Test Engineer",
    company: "Wipro",
    district: "Medchal-Malkajgiri",
    industry: "IT",
    required_skills: ["Manual Testing", "JIRA", "Communication"],
    preferred_skills: ["Selenium", "Automation", "Agile"],
    salary_min: 300000, salary_max: 400000,
    min_qualification: "B.Tech",
    experience_min: 0, experience_max: 1,
    status: "ACTIVE",
  },
  {
    job_id: "job_005",
    title: "Accounts Executive",
    company: "Deloitte India",
    district: "Hyderabad",
    industry: "BFSI",
    required_skills: ["Accounting", "Tally", "Excel"],
    preferred_skills: ["GST", "Auditing"],
    salary_min: 350000, salary_max: 500000,
    min_qualification: "B.Com",
    experience_min: 0, experience_max: 2,
    status: "ACTIVE",
  },
];

// ============================================================
// AI JOB MATCHING ALGORITHM
// ============================================================
function matchJobToGraduate(job: Job, graduate: Graduate): MatchResult {
  const breakdown = {
    skill_match: 0,
    location_match: 0,
    salary_match: 0,
    qualification_match: 0,
    industry_match: 0,
  };

  // 1. SKILL MATCH (40% weight)
  const gradSkills = graduate.skills.map(s => s.toLowerCase());
  const requiredSkills = job.required_skills.map(s => s.toLowerCase());
  const preferredSkills = job.preferred_skills.map(s => s.toLowerCase());

  const matchedRequired = requiredSkills.filter(s => gradSkills.includes(s));
  const matchedPreferred = preferredSkills.filter(s => gradSkills.includes(s));

  const requiredPct = requiredSkills.length > 0 ? matchedRequired.length / requiredSkills.length : 0;
  const preferredPct = preferredSkills.length > 0 ? matchedPreferred.length / preferredSkills.length : 0;
  breakdown.skill_match = Math.round((requiredPct * 0.7 + preferredPct * 0.3) * 40);

  // 2. LOCATION MATCH (20% weight)
  if (graduate.district === job.district) {
    breakdown.location_match = 20;
  } else if (["Hyderabad", "Rangareddy", "Medchal-Malkajgiri"].includes(graduate.district) &&
             ["Hyderabad", "Rangareddy", "Medchal-Malkajgiri"].includes(job.district)) {
    breakdown.location_match = 15; // Same metro area
  } else {
    breakdown.location_match = 5; // Different district
  }

  // 3. SALARY MATCH (20% weight)
  const gradSalaryMin = graduate.expected_salary_min || 200000;
  const gradSalaryMax = graduate.expected_salary_max || 800000;
  const overlap = Math.min(gradSalaryMax, job.salary_max) - Math.max(gradSalaryMin, job.salary_min);
  if (overlap > 0) {
    const overlapPct = overlap / (job.salary_max - job.salary_min || 1);
    breakdown.salary_match = Math.round(Math.min(overlapPct, 1) * 20);
  }

  // 4. QUALIFICATION MATCH (10% weight)
  const qualMap: Record<string, number> = {
    "Ph.D": 10, "M.Tech / M.E.": 9, "MBA": 9, "M.Sc": 8,
    "B.Tech / B.E.": 7, "B.Sc": 6, "B.Com": 6, "B.A.": 5,
    "Diploma (Engineering)": 4, "ITI Certificate": 3,
  };
  const minQualMap: Record<string, number> = {
    "B.Tech": 7, "B.Sc": 6, "B.Com": 6, "B.A.": 5, "Diploma": 4, "Any": 1,
  };
  const gradQualLevel = qualMap[graduate.degree] || 5;
  const minQualLevel = minQualMap[job.min_qualification] || 5;
  breakdown.qualification_match = gradQualLevel >= minQualLevel ? 10 : 5;

  // 5. INDUSTRY MATCH (10% weight)
  if (graduate.preferred_industry === job.industry) {
    breakdown.industry_match = 10;
  } else if (!graduate.preferred_industry) {
    breakdown.industry_match = 7; // No preference = neutral
  } else {
    breakdown.industry_match = 3;
  }

  const totalScore = Object.values(breakdown).reduce((a, b) => a + b, 0);

  const matchedSkillNames = job.required_skills.filter(s =>
    graduate.skills.some(gs => gs.toLowerCase() === s.toLowerCase())
  );
  const missingSkillNames = job.required_skills.filter(s =>
    !graduate.skills.some(gs => gs.toLowerCase() === s.toLowerCase())
  );

  return {
    job_id: job.job_id,
    title: job.title,
    company: job.company,
    match_score: totalScore,
    match_breakdown: breakdown,
    matched_skills: matchedSkillNames,
    missing_skills: missingSkillNames,
    recommended: totalScore >= 60,
  };
}

// ============================================================
// POST /api/jobs/match — Get ranked job recommendations
// ============================================================
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { graduate_id, limit = 10 } = body;

    // In production: fetch graduate from DB
    const graduate: Graduate = {
      graduate_id: graduate_id || "grad_001",
      tcid: "TG24738291847",
      skills: ["Python", "JavaScript", "SQL", "React.js", "Communication"],
      district: "Hyderabad",
      degree: "B.Tech / B.E.",
      specialization: "Computer Science",
      graduation_year: 2024,
      cgpa: 7.8,
      employability_score: 72,
      preferred_industry: "IT",
      expected_salary_min: 300000,
      expected_salary_max: 700000,
    };

    // Score all active jobs
    const results: MatchResult[] = JOBS_POOL
      .filter(job => job.status === "ACTIVE")
      .map(job => matchJobToGraduate(job, graduate))
      .sort((a, b) => b.match_score - a.match_score)
      .slice(0, limit);

    return NextResponse.json({
      success: true,
      graduate_id: graduate.graduate_id,
      tcid: graduate.tcid,
      total_matches: results.length,
      recommended_count: results.filter(r => r.recommended).length,
      results,
    });

  } catch (error) {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

// ============================================================
// GET /api/jobs/match — Get all active jobs (paginated)
// ============================================================
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const district = searchParams.get("district");
  const industry = searchParams.get("industry");
  const page = parseInt(searchParams.get("page") || "1");
  const limit = parseInt(searchParams.get("limit") || "20");

  let filtered = JOBS_POOL.filter(j => j.status === "ACTIVE");
  if (district) filtered = filtered.filter(j => j.district === district);
  if (industry) filtered = filtered.filter(j => j.industry === industry);

  const paginated = filtered.slice((page - 1) * limit, page * limit);

  return NextResponse.json({
    success: true,
    data: paginated,
    total: filtered.length,
    page, limit,
  });
}
