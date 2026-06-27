"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  TrendingUp, Briefcase, CreditCard, Award, BookOpen,
  CheckCircle2, Clock, AlertCircle, ChevronRight,
  MapPin, Building2, Star, ArrowUpRight, Bell,
  FileText, Target, Zap, BarChart3
} from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, RadialBarChart, RadialBar } from "recharts";

// ---- Mock Data ----
const SCORE_HISTORY = [
  { month: "Jan", score: 52 }, { month: "Feb", score: 58 }, { month: "Mar", score: 62 },
  { month: "Apr", score: 65 }, { month: "May", score: 70 }, { month: "Jun", score: 72 },
];

const BENEFIT_PAYMENTS = [
  { month: "March 2024", amount: 3000, status: "PAID", date: "01 Mar 2024" },
  { month: "April 2024", amount: 3000, status: "PAID", date: "01 Apr 2024" },
  { month: "May 2024", amount: 3000, status: "PAID", date: "01 May 2024" },
  { month: "June 2024", amount: 3000, status: "PROCESSING", date: "01 Jun 2024" },
  { month: "July 2024", amount: 3000, status: "UPCOMING", date: "01 Jul 2024" },
];

const JOB_MATCHES = [
  { id: "1", title: "Junior Software Developer", company: "Cyient Ltd", location: "Hyderabad", salary: "4-6 LPA", match: 94, type: "Full Time", posted: "2d ago", logo: "CY" },
  { id: "2", title: "Data Analyst", company: "TATA Consultancy Services", location: "Hyderabad", salary: "3.5-5 LPA", match: 88, type: "Full Time", posted: "1d ago", logo: "TC" },
  { id: "3", title: "Python Developer", company: "Infosys BPM", location: "Hyderabad", salary: "3-4.5 LPA", match: 82, type: "Full Time", posted: "3d ago", logo: "IF" },
  { id: "4", title: "Test Engineer", company: "Wipro Technologies", location: "Hyderabad", salary: "3-4 LPA", match: 76, type: "Full Time", posted: "5d ago", logo: "WP" },
];

const APPLICATIONS = [
  { company: "Cyient Ltd", role: "Junior Software Developer", status: "INTERVIEW", date: "10 Jun" },
  { company: "TCS", role: "Data Analyst", status: "SHORTLISTED", date: "08 Jun" },
  { company: "HCL Tech", role: "Software Engineer", status: "APPLIED", date: "05 Jun" },
  { company: "Infosys", role: "Systems Engineer", status: "REJECTED", date: "01 Jun" },
];

const SKILLS_GAP = [
  { skill: "React.js", current: 60, demand: 90, priority: "HIGH" },
  { skill: "SQL / Databases", current: 75, demand: 88, priority: "MEDIUM" },
  { skill: "Cloud (AWS)", current: 20, demand: 85, priority: "HIGH" },
  { skill: "Communication", current: 65, demand: 80, priority: "MEDIUM" },
];

const QUICK_ACTIONS = [
  { label: "Take Assessment", icon: Award, href: "/graduate/assessments", color: "#6470f3" },
  { label: "Browse Jobs", icon: Briefcase, href: "/graduate/jobs", color: "#14b8a6" },
  { label: "Build Resume", icon: FileText, href: "/graduate/resume", color: "#f59e0b" },
  { label: "View Benefits", icon: CreditCard, href: "/graduate/benefits", color: "#22c55e" },
  { label: "Skill Courses", icon: BookOpen, href: "/graduate/courses", color: "#a78bfa" },
  { label: "Score Details", icon: TrendingUp, href: "/graduate/score", color: "#2dd4bf" },
];

const STATUS_COLORS: Record<string, string> = {
  INTERVIEW: "badge-teal",
  SHORTLISTED: "badge-brand",
  APPLIED: "badge-gray",
  REJECTED: "badge-red",
  OFFERED: "badge-green",
  HIRED: "badge-green",
};

function ScoreRing({ score }: { score: number }) {
  const [displayed, setDisplayed] = useState(0);
  useEffect(() => {
    let curr = 0;
    const timer = setInterval(() => {
      curr += 2;
      if (curr >= score) { setDisplayed(score); clearInterval(timer); }
      else setDisplayed(curr);
    }, 20);
    return () => clearInterval(timer);
  }, [score]);

  const r = 60; const circumference = 2 * Math.PI * r;
  const pct = displayed / 100; const dash = pct * circumference;
  const category = score >= 70 ? "HIGH" : score >= 50 ? "MEDIUM" : score >= 30 ? "LOW" : "AT_RISK";
  const colors: Record<string, string> = { HIGH: "#14b8a6", MEDIUM: "#6470f3", LOW: "#f59e0b", AT_RISK: "#ef4444" };

  return (
    <div className="relative inline-flex items-center justify-center">
      <svg width="160" height="160" className="rotate-[-90deg]">
        <circle cx="80" cy="80" r={r} fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="12" />
        <circle cx="80" cy="80" r={r} fill="none"
          stroke={colors[category]} strokeWidth="12"
          strokeDasharray={`${dash} ${circumference - dash}`}
          strokeLinecap="round"
          style={{ filter: `drop-shadow(0 0 8px ${colors[category]})`, transition: "stroke-dasharray 0.1s linear" }}
        />
      </svg>
      <div className="absolute text-center">
        <div className="text-3xl font-bold text-white">{displayed}</div>
        <div className="text-xs text-slate-400">/100</div>
        <div className="text-[11px] font-semibold mt-0.5" style={{ color: colors[category] }}>{category}</div>
      </div>
    </div>
  );
}

export default function GraduateDashboard() {
  const today = new Date().toLocaleDateString("en-IN", { weekday: "long", year: "numeric", month: "long", day: "numeric" });

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Welcome */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-white" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            Good Evening, Ravi! 👋
          </h1>
          <p className="text-sm text-slate-400 mt-0.5">{today}</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="badge badge-green">✓ Aadhaar Verified</span>
          <span className="badge badge-brand">TCID: TG24738291847</span>
        </div>
      </div>

      {/* Alert Banner */}
      <div className="flex items-center gap-3 p-4 rounded-xl border border-amber-500/20 bg-amber-500/5">
        <AlertCircle className="w-5 h-5 text-amber-400 flex-shrink-0" />
        <div className="flex-1 min-w-0">
          <span className="text-sm text-amber-300 font-medium">Action Required: </span>
          <span className="text-sm text-amber-200/80">Complete your Domain Knowledge Assessment to increase your employability score by up to 15 points.</span>
        </div>
        <Link href="/graduate/assessments" className="btn btn-sm flex-shrink-0"
          style={{ background: "rgba(245,158,11,0.2)", color: "#fbbf24", border: "1px solid rgba(245,158,11,0.3)" }}>
          Take Now <ChevronRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {/* TOP ROW: Score + Benefits + Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Employability Score */}
        <div className="card p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-white text-sm">Employability Score</h2>
            <Link href="/graduate/score" className="text-xs text-indigo-400 flex items-center gap-1 hover:text-indigo-300">
              Details <ArrowUpRight className="w-3 h-3" />
            </Link>
          </div>
          <div className="flex flex-col items-center gap-3">
            <ScoreRing score={72} />
            <div className="w-full space-y-2">
              {[
                { label: "Academics", score: 32, max: 40, color: "#6470f3" },
                { label: "Skills & Certs", score: 20, max: 30, color: "#14b8a6" },
                { label: "Assessment", score: 14, max: 20, color: "#f59e0b" },
                { label: "Profile", score: 6, max: 10, color: "#22c55e" },
              ].map(item => (
                <div key={item.label}>
                  <div className="flex justify-between text-[11px] text-slate-400 mb-1">
                    <span>{item.label}</span>
                    <span className="text-white font-medium">{item.score}/{item.max}</span>
                  </div>
                  <div className="progress-bar">
                    <div className="progress-fill" style={{ width: `${(item.score / item.max) * 100}%`, background: item.color }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Score Trend */}
        <div className="card p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-white text-sm">Score Trend</h2>
            <span className="badge badge-teal text-[10px]">+20 this month</span>
          </div>
          <ResponsiveContainer width="100%" height={160}>
            <AreaChart data={SCORE_HISTORY}>
              <defs>
                <linearGradient id="scoreGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6470f3" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#6470f3" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="month" tick={{ fontSize: 10, fill: "#64748b" }} axisLine={false} tickLine={false} />
              <YAxis domain={[40, 100]} tick={{ fontSize: 10, fill: "#64748b" }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ background: "#1a1d2e", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "8px", fontSize: "12px" }} />
              <Area type="monotone" dataKey="score" stroke="#6470f3" strokeWidth={2} fill="url(#scoreGrad)" dot={{ r: 3, fill: "#6470f3" }} />
            </AreaChart>
          </ResponsiveContainer>
          <div className="mt-3 grid grid-cols-2 gap-3">
            <div className="p-2.5 rounded-lg bg-white/3 text-center">
              <div className="text-base font-bold text-white">72</div>
              <div className="text-[10px] text-slate-500">Current</div>
            </div>
            <div className="p-2.5 rounded-lg bg-white/3 text-center">
              <div className="text-base font-bold text-teal-400">85</div>
              <div className="text-[10px] text-slate-500">Target</div>
            </div>
          </div>
        </div>

        {/* Benefit Status */}
        <div className="card p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-white text-sm">Income Support Status</h2>
            <Link href="/graduate/benefits" className="text-xs text-indigo-400 flex items-center gap-1 hover:text-indigo-300">
              View All <ArrowUpRight className="w-3 h-3" />
            </Link>
          </div>
          <div className="flex items-center justify-between mb-3">
            <div>
              <div className="text-2xl font-bold text-white">₹3,000</div>
              <div className="text-xs text-slate-400">Monthly benefit</div>
            </div>
            <span className="badge badge-green">ACTIVE</span>
          </div>
          <div className="mb-3">
            <div className="flex justify-between text-xs text-slate-400 mb-1.5">
              <span>Plan Progress (4/12 months)</span>
              <span className="text-white font-medium">33%</span>
            </div>
            <div className="progress-bar h-2">
              <div className="progress-fill" style={{ width: "33%" }} />
            </div>
          </div>
          <div className="space-y-2 mt-4">
            {BENEFIT_PAYMENTS.slice(2).map((p, i) => (
              <div key={i} className="flex items-center justify-between py-1.5 border-b border-white/4">
                <div>
                  <div className="text-xs font-medium text-slate-300">{p.month}</div>
                  <div className="text-[10px] text-slate-500">{p.date}</div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-semibold text-white">₹{p.amount.toLocaleString()}</span>
                  <span className={`badge text-[10px] ${p.status === "PAID" ? "badge-green" : p.status === "PROCESSING" ? "badge-yellow" : "badge-gray"}`}>
                    {p.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* QUICK ACTIONS */}
      <div>
        <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-3">Quick Actions</h2>
        <div className="grid grid-cols-3 md:grid-cols-6 gap-3">
          {QUICK_ACTIONS.map((action, i) => {
            const Icon = action.icon;
            return (
              <Link key={i} href={action.href}
                className="card p-3 flex flex-col items-center gap-2 text-center group cursor-pointer">
                <div className="w-9 h-9 rounded-xl flex items-center justify-center transition-transform group-hover:scale-110"
                  style={{ background: `${action.color}20`, border: `1px solid ${action.color}30` }}>
                  <Icon className="w-4 h-4" style={{ color: action.color }} />
                </div>
                <span className="text-[11px] text-slate-400 group-hover:text-slate-200 transition-colors leading-tight">{action.label}</span>
              </Link>
            );
          })}
        </div>
      </div>

      {/* JOBS + APPLICATIONS */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Job Recommendations */}
        <div className="card p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="font-semibold text-white text-sm">AI Job Recommendations</h2>
              <p className="text-[11px] text-slate-500">Based on your skills and score</p>
            </div>
            <Link href="/graduate/jobs" className="btn btn-sm btn-secondary">
              View All <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="space-y-3">
            {JOB_MATCHES.map(job => (
              <div key={job.id} className="p-3 rounded-xl border border-white/5 hover:border-indigo-500/20 transition-all group cursor-pointer">
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg flex items-center justify-center text-xs font-bold flex-shrink-0"
                    style={{ background: "rgba(100,112,243,0.15)", color: "#8195f8" }}>
                    {job.logo}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="text-sm font-medium text-white group-hover:text-indigo-300 transition-colors truncate">{job.title}</div>
                        <div className="text-xs text-slate-400 flex items-center gap-2 mt-0.5">
                          <Building2 className="w-3 h-3" /> {job.company}
                          <MapPin className="w-3 h-3 ml-1" /> {job.location}
                        </div>
                      </div>
                      <div className="flex flex-col items-end gap-1 flex-shrink-0">
                        <div className="flex items-center gap-1 text-teal-400 text-[11px] font-bold">
                          <Target className="w-3 h-3" /> {job.match}%
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 mt-1.5">
                      <span className="badge badge-gray text-[10px]">{job.salary}</span>
                      <span className="badge badge-brand text-[10px]">{job.type}</span>
                      <span className="text-[10px] text-slate-500 ml-auto">{job.posted}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Applications Tracker */}
        <div className="card p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="font-semibold text-white text-sm">My Applications</h2>
              <p className="text-[11px] text-slate-500">Track your application status</p>
            </div>
            <Link href="/graduate/applications" className="btn btn-sm btn-secondary">
              View All <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Funnel Stats */}
          <div className="grid grid-cols-4 gap-2 mb-4">
            {[
              { label: "Applied", value: 12, color: "#64748b" },
              { label: "Shortlisted", value: 4, color: "#6470f3" },
              { label: "Interview", value: 2, color: "#14b8a6" },
              { label: "Offered", value: 0, color: "#22c55e" },
            ].map(s => (
              <div key={s.label} className="text-center p-2 rounded-lg" style={{ background: `${s.color}15` }}>
                <div className="text-lg font-bold" style={{ color: s.color }}>{s.value}</div>
                <div className="text-[10px] text-slate-500">{s.label}</div>
              </div>
            ))}
          </div>

          <div className="space-y-2.5">
            {APPLICATIONS.map((app, i) => (
              <div key={i} className="flex items-center justify-between p-2.5 rounded-lg border border-white/4">
                <div>
                  <div className="text-sm font-medium text-slate-200">{app.role}</div>
                  <div className="text-xs text-slate-500 flex items-center gap-1">
                    <Building2 className="w-3 h-3" /> {app.company} · {app.date}
                  </div>
                </div>
                <span className={`badge text-[10px] ${STATUS_COLORS[app.status] || "badge-gray"}`}>{app.status}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* SKILL GAP */}
      <div className="card p-5">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="font-semibold text-white text-sm flex items-center gap-2">
              <Zap className="w-4 h-4 text-amber-400" /> AI Skill Gap Analysis
            </h2>
            <p className="text-[11px] text-slate-500">Skills you should improve based on market demand</p>
          </div>
          <Link href="/graduate/courses" className="btn btn-sm btn-secondary">
            Explore Courses <ChevronRight className="w-3.5 h-3.5" />
          </Link>
        </div>
        <div className="space-y-4">
          {SKILLS_GAP.map(skill => (
            <div key={skill.skill}>
              <div className="flex items-center justify-between mb-1.5">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium text-slate-200">{skill.skill}</span>
                  <span className={`badge text-[10px] ${skill.priority === "HIGH" ? "badge-red" : "badge-yellow"}`}>
                    {skill.priority} PRIORITY
                  </span>
                </div>
                <span className="text-xs text-slate-400">
                  You: {skill.current}% | Market: {skill.demand}%
                </span>
              </div>
              <div className="relative h-5 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.05)" }}>
                <div className="h-full rounded-full transition-all duration-1000"
                  style={{ width: `${skill.demand}%`, background: "rgba(100,112,243,0.2)" }} />
                <div className="absolute top-0 left-0 h-full rounded-full transition-all duration-1000"
                  style={{ width: `${skill.current}%`, background: "linear-gradient(90deg, #4f52e7, #6470f3)" }} />
                <div className="absolute top-0 left-0 h-full flex items-center px-2">
                  <span className="text-[10px] text-white font-medium">Gap: {skill.demand - skill.current}%</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
