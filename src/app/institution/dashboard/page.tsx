"use client";

import { Users, CheckCircle2, Briefcase, TrendingUp, Upload, Award, ChevronRight, BarChart3 } from "lucide-react";
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip } from "recharts";
import Link from "next/link";

const DEGREE_WISE = [
  { name: "B.Tech", graduates: 4820, placed: 3102, pct: 64 },
  { name: "B.Sc", graduates: 2140, placed: 980, pct: 46 },
  { name: "B.Com", graduates: 1860, placed: 760, pct: 41 },
  { name: "MBA", graduates: 1240, placed: 910, pct: 73 },
  { name: "M.Tech", graduates: 680, placed: 580, pct: 85 },
];

const PLACEMENT_TREND = [
  { year: "2020", placed: 48 }, { year: "2021", placed: 52 }, { year: "2022", placed: 58 },
  { year: "2023", placed: 63 }, { year: "2024", placed: 71 },
];

const STATUS_PIE = [
  { name: "Placed", value: 63, color: "#14b8a6" },
  { name: "Job Seeking", value: 27, color: "#6470f3" },
  { name: "Higher Studies", value: 7, color: "#f59e0b" },
  { name: "Other", value: 3, color: "#64748b" },
];

const RECENT_GRADUATES = [
  { name: "Anitha Nair", degree: "B.Tech CSE", cgpa: "8.9", tcid: "TG24891023", status: "PLACED", company: "TCS" },
  { name: "Ravi Teja", degree: "MBA Finance", cgpa: "7.8", tcid: "TG24782341", status: "PLACED", company: "HDFC Bank" },
  { name: "Swathi Krishna", degree: "B.Tech ECE", cgpa: "8.2", tcid: "TG24673412", status: "SEEKING", company: "—" },
  { name: "Mohan Babu", degree: "B.Sc Math", cgpa: "7.1", tcid: "TG24564523", status: "SEEKING", company: "—" },
  { name: "Lakshmi Devi", degree: "M.Tech CS", cgpa: "9.1", tcid: "TG24455634", status: "PLACED", company: "Google India" },
];

export default function InstitutionDashboard() {
  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-white">Institution Dashboard</h1>
          <p className="text-sm text-slate-400">Osmania University · Academic Year 2023-24</p>
        </div>
        <div className="flex gap-3">
          <Link href="/institution/upload" className="btn btn-primary">
            <Upload className="w-4 h-4" /> Upload Graduates
          </Link>
        </div>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Total Graduates (2024)", value: "10,740", icon: Users, color: "#6470f3" },
          { label: "Registered on T-GEIP", value: "9,842", icon: CheckCircle2, color: "#14b8a6" },
          { label: "Placed / Employed", value: "6,201", icon: Briefcase, color: "#22c55e" },
          { label: "Placement Rate", value: "71%", icon: TrendingUp, color: "#f59e0b" },
        ].map((kpi, i) => {
          const Icon = kpi.icon;
          return (
            <div key={i} className="stat-card">
              <div className="flex items-center gap-2 mb-2"><Icon className="w-4 h-4" style={{ color: kpi.color }} />
                <span className="text-xs text-slate-400">{kpi.label}</span></div>
              <div className="text-2xl font-bold text-white">{kpi.value}</div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Placement Status Pie */}
        <div className="card p-5">
          <h2 className="font-semibold text-white text-sm mb-4">Graduate Status</h2>
          <ResponsiveContainer width="100%" height={160}>
            <PieChart>
              <Pie data={STATUS_PIE} cx="50%" cy="50%" innerRadius={45} outerRadius={70} paddingAngle={3} dataKey="value">
                {STATUS_PIE.map((e, i) => <Cell key={i} fill={e.color} />)}
              </Pie>
              <Tooltip formatter={(v) => [`${v}%`, ""]} contentStyle={{ background: "#1a1d2e", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "8px", fontSize: "12px" }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-1.5 mt-2">
            {STATUS_PIE.map(s => (
              <div key={s.name} className="flex items-center justify-between">
                <div className="flex items-center gap-2"><div className="w-2.5 h-2.5 rounded-full" style={{ background: s.color }} />
                  <span className="text-xs text-slate-400">{s.name}</span></div>
                <span className="text-xs font-semibold text-white">{s.value}%</span>
              </div>
            ))}
          </div>
        </div>

        {/* Degree-wise Placement */}
        <div className="card p-5">
          <h2 className="font-semibold text-white text-sm mb-4">Placement by Degree</h2>
          <div className="space-y-3">
            {DEGREE_WISE.map(d => (
              <div key={d.name}>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-slate-300">{d.name}</span>
                  <span className="text-white font-semibold">{d.pct}% ({d.placed}/{d.graduates})</span>
                </div>
                <div className="progress-bar h-2">
                  <div className="progress-fill" style={{ width: `${d.pct}%`, background: d.pct > 70 ? "#14b8a6" : "#6470f3" }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Placement Trend */}
        <div className="card p-5">
          <h2 className="font-semibold text-white text-sm mb-4">Placement Rate Trend</h2>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={PLACEMENT_TREND} barSize={32}>
              <XAxis dataKey="year" tick={{ fontSize: 10, fill: "#64748b" }} axisLine={false} tickLine={false} />
              <YAxis domain={[0, 100]} tick={{ fontSize: 10, fill: "#64748b" }} axisLine={false} tickLine={false} />
              <Tooltip formatter={(v) => [`${v}%`, "Placement"]} contentStyle={{ background: "#1a1d2e", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "8px", fontSize: "12px" }} />
              <Bar dataKey="placed" fill="#f59e0b" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Graduates */}
      <div className="card p-5">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-semibold text-white text-sm">Recent Graduate Records</h2>
          <Link href="/institution/students" className="btn btn-sm btn-secondary">View All <ChevronRight className="w-3.5 h-3.5" /></Link>
        </div>
        <div className="overflow-x-auto">
          <table className="data-table">
            <thead><tr><th>Name</th><th>Degree</th><th>CGPA</th><th>TCID</th><th>Status</th><th>Employer</th></tr></thead>
            <tbody>
              {RECENT_GRADUATES.map((g, i) => (
                <tr key={i}>
                  <td className="font-medium text-white">{g.name}</td>
                  <td>{g.degree}</td>
                  <td>{g.cgpa}</td>
                  <td className="font-mono text-xs text-slate-400">{g.tcid}</td>
                  <td><span className={`badge text-[10px] ${g.status === "PLACED" ? "badge-green" : "badge-brand"}`}>{g.status}</span></td>
                  <td className="text-slate-400">{g.company}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
