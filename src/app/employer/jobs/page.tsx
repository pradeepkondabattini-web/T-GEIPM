"use client";
import { Briefcase, MapPin, Users, Clock, CheckCircle2, Edit, Eye, Plus } from "lucide-react";
import Link from "next/link";

const JOBS = [
  { id: "job_001", title: "Junior Software Developer", district: "Hyderabad", openings: 3, applications: 18, shortlisted: 4, status: "ACTIVE", posted: "10 Jun 2024", deadline: "25 Jun 2024", salary: "4–6 LPA", skills: ["Python", "React.js", "SQL"] },
  { id: "job_002", title: "Data Analyst", district: "Rangareddy", openings: 2, applications: 12, shortlisted: 2, status: "ACTIVE", posted: "08 Jun 2024", deadline: "22 Jun 2024", salary: "3.5–5 LPA", skills: ["Excel", "SQL", "Power BI"] },
  { id: "job_003", title: "Network Engineer", district: "Hyderabad", openings: 1, applications: 7, shortlisted: 1, status: "CLOSED", posted: "01 Jun 2024", deadline: "15 Jun 2024", salary: "4–5 LPA", skills: ["Cisco", "Linux", "TCP/IP"] },
  { id: "job_004", title: "QA Tester", district: "Warangal", openings: 2, applications: 5, shortlisted: 0, status: "DRAFT", posted: "13 Jun 2024", deadline: "30 Jun 2024", salary: "3–4 LPA", skills: ["Selenium", "JIRA", "Testing"] },
];

const STATUS_CFG: Record<string, string> = { ACTIVE: "badge-green", CLOSED: "badge-gray", DRAFT: "badge-yellow" };

export default function JobsPage() {
  return (
    <div className="max-w-5xl mx-auto space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-white">Job Postings</h1>
          <p className="text-sm text-slate-400">{JOBS.filter(j => j.status === "ACTIVE").length} active · {JOBS.reduce((s, j) => s + j.applications, 0)} total applications</p>
        </div>
        <Link href="/employer/post-job" className="btn btn-primary">
          <Plus className="w-4 h-4" /> Post New Job
        </Link>
      </div>
      <div className="space-y-3">
        {JOBS.map(job => (
          <div key={job.id} className="card p-5">
            <div className="flex items-start justify-between flex-wrap gap-3">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <h2 className="font-semibold text-white">{job.title}</h2>
                  <span className={`badge text-[10px] ${STATUS_CFG[job.status]}`}>{job.status}</span>
                </div>
                <div className="flex flex-wrap gap-4 text-xs text-slate-400">
                  <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {job.district}</span>
                  <span className="flex items-center gap-1"><Briefcase className="w-3 h-3" /> {job.openings} opening(s)</span>
                  <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> Deadline: {job.deadline}</span>
                  <span>{job.salary}</span>
                </div>
                <div className="flex gap-1.5 mt-2">
                  {job.skills.map(s => <span key={s} className="badge badge-brand text-[9px]">{s}</span>)}
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="text-center">
                  <div className="text-xl font-bold text-white">{job.applications}</div>
                  <div className="text-[10px] text-slate-500">Applications</div>
                </div>
                <div className="text-center">
                  <div className="text-xl font-bold text-teal-400">{job.shortlisted}</div>
                  <div className="text-[10px] text-slate-500">Shortlisted</div>
                </div>
                <div className="flex gap-2">
                  <Link href="/employer/candidates" className="btn btn-secondary btn-sm">
                    <Users className="w-3.5 h-3.5" /> View
                  </Link>
                  <button className="btn btn-ghost btn-sm"><Edit className="w-3.5 h-3.5" /></button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
