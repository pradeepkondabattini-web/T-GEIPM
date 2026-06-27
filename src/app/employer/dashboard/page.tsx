"use client";

import { Briefcase, Users, CheckCircle2, Clock, TrendingUp, Star, ArrowUpRight, Eye, ChevronRight } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, FunnelChart, Funnel, LabelList } from "recharts";
import Link from "next/link";

const JOBS_POSTED = [
  { title: "Junior Software Developer", openings: 5, applications: 142, shortlisted: 28, interviews: 12, hired: 3, status: "ACTIVE", posted: "10 Jun" },
  { title: "Data Analyst", openings: 3, applications: 98, shortlisted: 19, interviews: 8, hired: 2, status: "ACTIVE", posted: "08 Jun" },
  { title: "QA Engineer", openings: 4, applications: 76, shortlisted: 14, interviews: 6, hired: 0, status: "ACTIVE", posted: "05 Jun" },
  { title: "DevOps Engineer", openings: 2, applications: 45, shortlisted: 8, interviews: 3, hired: 1, status: "PAUSED", posted: "01 Jun" },
];

const TOP_CANDIDATES = [
  { name: "Arjun Sharma", tcid: "TG24789012", score: 89, skills: ["Python", "ML", "SQL"], match: 96, district: "Hyderabad" },
  { name: "Divya Reddy", tcid: "TG24456123", score: 84, skills: ["React", "Node.js", "AWS"], match: 91, district: "Karimnagar" },
  { name: "Venkat Rao", tcid: "TG24234890", score: 78, skills: ["Java", "Spring", "MySQL"], match: 87, district: "Warangal" },
  { name: "Preethi Singh", tcid: "TG24567234", score: 76, skills: ["Data Analysis", "Excel", "Python"], match: 83, district: "Rangareddy" },
];

const HIRING_TREND = [
  { month: "Jan", hired: 4 }, { month: "Feb", hired: 7 }, { month: "Mar", hired: 12 },
  { month: "Apr", hired: 9 }, { month: "May", hired: 15 }, { month: "Jun", hired: 6 },
];

const UPCOMING_INTERVIEWS = [
  { candidate: "Arjun Sharma", role: "Junior Software Developer", date: "14 Jun, 10:30 AM", mode: "Video", interviewer: "R. Mohan" },
  { candidate: "Divya Reddy", role: "Data Analyst", date: "14 Jun, 02:00 PM", mode: "In-Person", interviewer: "S. Lakshmi" },
  { candidate: "Kiran Kumar", role: "QA Engineer", date: "15 Jun, 11:00 AM", mode: "Video", interviewer: "P. Ravi" },
];

export default function EmployerDashboard() {
  const totalApps = JOBS_POSTED.reduce((s, j) => s + j.applications, 0);
  const totalHired = JOBS_POSTED.reduce((s, j) => s + j.hired, 0);

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-white">Employer Dashboard</h1>
          <p className="text-sm text-slate-400">Cyient Limited · Hyderabad</p>
        </div>
        <Link href="/employer/jobs/new" className="btn btn-primary">
          + Post New Job
        </Link>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Active Jobs", value: "3", color: "#6470f3", icon: Briefcase },
          { label: "Total Applications", value: totalApps.toString(), color: "#14b8a6", icon: Users },
          { label: "Interviews This Week", value: "12", color: "#f59e0b", icon: Clock },
          { label: "Graduates Hired (2024)", value: totalHired.toString(), color: "#22c55e", icon: CheckCircle2 },
        ].map((kpi, i) => {
          const Icon = kpi.icon;
          return (
            <div key={i} className="stat-card">
              <div className="flex items-center gap-2 mb-2">
                <Icon className="w-4 h-4" style={{ color: kpi.color }} />
                <span className="text-xs text-slate-400">{kpi.label}</span>
              </div>
              <div className="text-2xl font-bold text-white">{kpi.value}</div>
            </div>
          );
        })}
      </div>

      {/* Active Jobs */}
      <div className="card p-5">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-semibold text-white text-sm">Active Job Postings</h2>
          <Link href="/employer/jobs" className="btn btn-sm btn-secondary">Manage All <ChevronRight className="w-3.5 h-3.5" /></Link>
        </div>
        <div className="overflow-x-auto">
          <table className="data-table">
            <thead>
              <tr><th>Job Title</th><th>Openings</th><th>Applications</th><th>Shortlisted</th><th>Interviews</th><th>Hired</th><th>Status</th><th></th></tr>
            </thead>
            <tbody>
              {JOBS_POSTED.map((job, i) => (
                <tr key={i}>
                  <td className="font-medium text-white">{job.title}</td>
                  <td>{job.openings}</td>
                  <td><span className="text-indigo-400 font-semibold">{job.applications}</span></td>
                  <td>{job.shortlisted}</td>
                  <td>{job.interviews}</td>
                  <td><span className="text-teal-400 font-semibold">{job.hired}</span></td>
                  <td><span className={`badge text-[10px] ${job.status === "ACTIVE" ? "badge-green" : "badge-yellow"}`}>{job.status}</span></td>
                  <td><Link href="/employer/jobs" className="btn btn-ghost btn-sm p-1"><Eye className="w-3.5 h-3.5" /></Link></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Top Matching Candidates */}
        <div className="card p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-white text-sm">Top AI-Matched Candidates</h2>
            <Link href="/employer/candidates" className="btn btn-sm btn-secondary">Search All <ChevronRight className="w-3.5 h-3.5" /></Link>
          </div>
          <div className="space-y-3">
            {TOP_CANDIDATES.map((c, i) => (
              <div key={i} className="flex items-center justify-between p-3 rounded-xl border border-white/5 hover:border-teal-500/20 transition-all">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold"
                    style={{ background: "linear-gradient(135deg, #0d9488, #14b8a6)", color: "white" }}>
                    {c.name.split(" ").map(n => n[0]).join("")}
                  </div>
                  <div>
                    <div className="text-sm font-medium text-white">{c.name}</div>
                    <div className="text-[11px] text-slate-500">{c.tcid} · {c.district}</div>
                    <div className="flex gap-1 mt-1">
                      {c.skills.map(s => <span key={s} className="badge badge-gray text-[9px]">{s}</span>)}
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-teal-400 font-bold text-sm">{c.match}%</div>
                  <div className="text-[10px] text-slate-500">Match</div>
                  <div className="text-[11px] text-slate-300 mt-1">Score: {c.score}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Upcoming Interviews + Hiring Chart */}
        <div className="space-y-5">
          <div className="card p-5">
            <h2 className="font-semibold text-white text-sm mb-4">Upcoming Interviews</h2>
            <div className="space-y-3">
              {UPCOMING_INTERVIEWS.map((iv, i) => (
                <div key={i} className="flex items-center justify-between p-3 rounded-xl border border-white/5">
                  <div>
                    <div className="text-sm font-medium text-white">{iv.candidate}</div>
                    <div className="text-[11px] text-slate-400">{iv.role}</div>
                    <div className="text-[11px] text-teal-400 mt-0.5">{iv.date} · {iv.mode}</div>
                  </div>
                  <div className="text-right text-[11px] text-slate-500">{iv.interviewer}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="card p-5">
            <h2 className="font-semibold text-white text-sm mb-4">Monthly Hiring</h2>
            <ResponsiveContainer width="100%" height={120}>
              <BarChart data={HIRING_TREND} barSize={20}>
                <XAxis dataKey="month" tick={{ fontSize: 10, fill: "#64748b" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 10, fill: "#64748b" }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ background: "#1a1d2e", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "8px", fontSize: "12px" }} />
                <Bar dataKey="hired" fill="#14b8a6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
