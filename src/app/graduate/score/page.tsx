"use client";
import { TrendingUp, Target, Zap, ChevronRight, BookOpen } from "lucide-react";
import Link from "next/link";
import { RadarChart, Radar, PolarGrid, PolarAngleAxis, ResponsiveContainer, Tooltip } from "recharts";

const RADAR_DATA = [
  { subject: "Programming", A: 72, fullMark: 100 },
  { subject: "SQL/DB", A: 78, fullMark: 100 },
  { subject: "Communication", A: 65, fullMark: 100 },
  { subject: "Problem Solving", A: 80, fullMark: 100 },
  { subject: "Cloud", A: 25, fullMark: 100 },
  { subject: "Teamwork", A: 70, fullMark: 100 },
];

const SCORE_BREAKDOWN = [
  { label: "Academic Performance", score: 32, max: 40, color: "#6470f3", pct: 80 },
  { label: "Skills & Certifications", score: 20, max: 30, color: "#14b8a6", pct: 67 },
  { label: "Assessment Results", score: 14, max: 20, color: "#f59e0b", pct: 70 },
  { label: "Profile Completeness", score: 6, max: 10, color: "#22c55e", pct: 60 },
];

const IMPROVEMENT_TIPS = [
  { action: "Complete Domain Knowledge Assessment", impact: "+8 pts", priority: "HIGH", href: "/graduate/assessments" },
  { action: "Add AWS Cloud certification", impact: "+5 pts", priority: "HIGH", href: "/graduate/courses" },
  { action: "Complete profile (add projects)", impact: "+2 pts", priority: "MEDIUM", href: "/graduate/profile" },
  { action: "Enroll in Communication Skills course", impact: "+3 pts", priority: "MEDIUM", href: "/graduate/courses" },
];

export default function ScorePage() {
  const total = SCORE_BREAKDOWN.reduce((s, b) => s + b.score, 0);
  const category = total >= 70 ? "HIGH" : total >= 50 ? "MEDIUM" : "LOW";
  const categoryColor = { HIGH: "#14b8a6", MEDIUM: "#6470f3", LOW: "#f59e0b" }[category];

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div>
        <h1 className="text-xl font-bold text-white">Employability Score</h1>
        <p className="text-sm text-slate-400">Your 100-point employability index — updated in real time</p>
      </div>

      {/* Score Hero */}
      <div className="card p-6 flex flex-col md:flex-row items-center gap-8">
        <div className="relative flex-shrink-0">
          <svg width="160" height="160" className="rotate-[-90deg]">
            <circle cx="80" cy="80" r="60" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="12" />
            <circle cx="80" cy="80" r="60" fill="none" stroke={categoryColor}
              strokeWidth="12" strokeDasharray={`${(total / 100) * 377} ${377 - (total / 100) * 377}`}
              strokeLinecap="round" style={{ filter: `drop-shadow(0 0 8px ${categoryColor})` }} />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <div className="text-4xl font-bold text-white">{total}</div>
            <div className="text-xs text-slate-400">/100</div>
            <div className="text-xs font-bold mt-1" style={{ color: categoryColor }}>{category}</div>
          </div>
        </div>
        <div className="flex-1 space-y-3 w-full">
          <div className="flex items-center justify-between mb-1">
            <h2 className="font-semibold text-white">Score Breakdown</h2>
            <span className="text-sm text-slate-400">Total: {total}/100</span>
          </div>
          {SCORE_BREAKDOWN.map(b => (
            <div key={b.label}>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-300">{b.label}</span>
                <span className="font-semibold text-white">{b.score}/{b.max}</span>
              </div>
              <div className="progress-bar h-2.5">
                <div className="progress-fill" style={{ width: `${b.pct}%`, background: b.color }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Radar */}
        <div className="card p-5">
          <h2 className="font-semibold text-white text-sm mb-4">Skill Radar</h2>
          <ResponsiveContainer width="100%" height={240}>
            <RadarChart data={RADAR_DATA}>
              <PolarGrid stroke="rgba(255,255,255,0.08)" />
              <PolarAngleAxis dataKey="subject" tick={{ fontSize: 11, fill: "#94a3b8" }} />
              <Radar dataKey="A" stroke="#6470f3" fill="#6470f3" fillOpacity={0.2} strokeWidth={2} dot={{ fill: "#6470f3", r: 3 }} />
              <Tooltip contentStyle={{ background: "#1a1d2e", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "8px", fontSize: "12px" }} />
            </RadarChart>
          </ResponsiveContainer>
        </div>

        {/* Improvement Tips */}
        <div className="card p-5">
          <h2 className="font-semibold text-white text-sm mb-4 flex items-center gap-2">
            <Zap className="w-4 h-4 text-amber-400" /> How to Improve Your Score
          </h2>
          <div className="space-y-2.5">
            {IMPROVEMENT_TIPS.map((tip, i) => (
              <Link key={i} href={tip.href}
                className="flex items-center justify-between p-3 rounded-xl border border-white/5 hover:border-indigo-500/20 transition-all group">
                <div className="flex items-center gap-3">
                  <div className={`w-2 h-2 rounded-full flex-shrink-0 ${tip.priority === "HIGH" ? "bg-red-400" : "bg-amber-400"}`} />
                  <div>
                    <div className="text-sm text-slate-200 group-hover:text-white transition-colors">{tip.action}</div>
                    <span className={`badge text-[10px] ${tip.priority === "HIGH" ? "badge-red" : "badge-yellow"}`}>{tip.priority}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  <span className="text-teal-400 font-bold text-sm">{tip.impact}</span>
                  <ChevronRight className="w-4 h-4 text-slate-600 group-hover:text-slate-400" />
                </div>
              </Link>
            ))}
          </div>
          <div className="mt-4 p-3 rounded-xl border border-indigo-500/15 bg-indigo-500/5 text-center">
            <div className="text-xs text-slate-400">Potential score with all improvements</div>
            <div className="text-2xl font-bold text-indigo-400 mt-0.5">{total + 18}/100</div>
          </div>
        </div>
      </div>
    </div>
  );
}
