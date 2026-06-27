"use client";

import { useState } from "react";
import {
  Users, Briefcase, CreditCard, AlertTriangle, TrendingUp, Building2,
  ArrowUpRight, ArrowDownRight, ChevronRight, Download, RefreshCw,
  Award, CheckCircle2, Clock, XCircle, Globe, Zap
} from "lucide-react";
import {
  AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer,
  BarChart, Bar, PieChart, Pie, Cell, LineChart, Line, CartesianGrid, Legend
} from "recharts";
import Link from "next/link";

// ---- Mock Data ----
const MONTHLY_TREND = [
  { month: "Jan", graduates: 18200, employed: 4200, benefits: 12100, fraudAlerts: 45 },
  { month: "Feb", graduates: 22400, employed: 5800, benefits: 14200, fraudAlerts: 38 },
  { month: "Mar", graduates: 28600, employed: 8100, benefits: 17500, fraudAlerts: 62 },
  { month: "Apr", graduates: 35100, employed: 11300, benefits: 20200, fraudAlerts: 41 },
  { month: "May", graduates: 41500, employed: 15600, benefits: 22800, fraudAlerts: 55 },
  { month: "Jun", graduates: 48200, employed: 19800, benefits: 24600, fraudAlerts: 33 },
];

const DISTRICT_DATA = [
  { district: "Hyderabad", graduates: 85420, employed: 42100, benefits: 28000, score: 68 },
  { district: "Rangareddy", graduates: 42180, employed: 18900, benefits: 16200, score: 62 },
  { district: "Karimnagar", graduates: 28640, employed: 9800, benefits: 12400, score: 52 },
  { district: "Warangal", graduates: 31200, employed: 11200, benefits: 13600, score: 55 },
  { district: "Nizamabad", graduates: 19800, employed: 6200, benefits: 9100, score: 48 },
  { district: "Nalgonda", graduates: 22100, employed: 7400, benefits: 10200, score: 50 },
];

const SCORE_DISTRIBUTION = [
  { name: "HIGH (70-100)", value: 28, color: "#14b8a6" },
  { name: "MEDIUM (50-69)", value: 35, color: "#6470f3" },
  { name: "LOW (30-49)", value: 24, color: "#f59e0b" },
  { name: "AT_RISK (<30)", value: 13, color: "#ef4444" },
];

const INDUSTRY_DEMAND = [
  { industry: "IT/ITES", demand: 92, supply: 68, gap: 24 },
  { industry: "Healthcare", demand: 78, supply: 55, gap: 23 },
  { industry: "Manufacturing", demand: 65, supply: 48, gap: 17 },
  { industry: "BFSI", demand: 58, supply: 42, gap: 16 },
  { industry: "Education", demand: 45, supply: 52, gap: -7 },
  { industry: "Agriculture", demand: 38, supply: 68, gap: -30 },
];

const FRAUD_CASES = [
  { id: "FC001", graduate: "Priya Sharma", tcid: "TG24123456", type: "MULTIPLE_ENROLLMENT", score: 92, status: "OPEN", date: "12 Jun 2024" },
  { id: "FC002", graduate: "Suresh Babu", tcid: "TG24234567", type: "FAKE_EMPLOYMENT", score: 88, status: "UNDER_INVESTIGATION", date: "10 Jun 2024" },
  { id: "FC003", graduate: "Anitha Reddy", tcid: "TG24345678", type: "DUPLICATE_IDENTITY", score: 96, status: "OPEN", date: "09 Jun 2024" },
  { id: "FC004", graduate: "Kiran Kumar", tcid: "TG24456789", type: "BENEFIT_FRAUD", score: 74, status: "RESOLVED", date: "05 Jun 2024" },
];

const RECENT_ACTIVITIES = [
  { icon: Users, color: "#6470f3", text: "1,240 new graduates registered today", time: "2m ago" },
  { icon: Briefcase, color: "#14b8a6", text: "342 job applications processed", time: "15m ago" },
  { icon: AlertTriangle, color: "#ef4444", text: "3 new fraud alerts detected", time: "32m ago" },
  { icon: CreditCard, color: "#22c55e", text: "₹89.4L disbursed in benefit payments", time: "1h ago" },
  { icon: Award, color: "#f59e0b", text: "8,421 assessments completed this week", time: "2h ago" },
  { icon: Building2, color: "#a78bfa", text: "24 new employers verified and onboarded", time: "3h ago" },
];

const KPI_CARDS = [
  { label: "Total Graduates", value: "4,24,810", change: "+12,420 this month", up: true, icon: Users, color: "#6470f3", sub: "Registered on platform" },
  { label: "Employed", value: "1,82,340", change: "+8,900 this month", up: true, icon: Briefcase, color: "#14b8a6", sub: "42.9% of registered" },
  { label: "Active Beneficiaries", value: "98,210", change: "+2,140 this month", up: false, icon: CreditCard, color: "#f59e0b", sub: "₹29.46 Cr/month outflow" },
  { label: "Fraud Cases", value: "1,247", change: "+34 this week", up: false, icon: AlertTriangle, color: "#ef4444", sub: "Under monitoring" },
  { label: "Employers", value: "12,840", change: "+340 this month", up: true, icon: Building2, color: "#22c55e", sub: "Verified & active" },
  { label: "Active Jobs", value: "34,620", change: "+2,810 this week", up: true, icon: TrendingUp, color: "#a78bfa", sub: "Across 33 districts" },
];

const FRAUD_TYPE_COLORS: Record<string, string> = {
  MULTIPLE_ENROLLMENT: "badge-red",
  FAKE_EMPLOYMENT: "badge-orange",
  DUPLICATE_IDENTITY: "badge-red",
  BENEFIT_FRAUD: "badge-yellow",
};

const FRAUD_STATUS_COLORS: Record<string, string> = {
  OPEN: "badge-red",
  UNDER_INVESTIGATION: "badge-yellow",
  RESOLVED: "badge-green",
  DISMISSED: "badge-gray",
};

export default function AdminDashboard() {
  const [refreshing, setRefreshing] = useState(false);
  const handleRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1000);
  };

  return (
    <div className="space-y-6 max-w-screen-2xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-white" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            Program Dashboard
          </h1>
          <p className="text-sm text-slate-400">T-GEIP · Telangana State Analytics · Real-time Data</p>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={handleRefresh} className="btn btn-ghost btn-sm text-slate-400">
            <RefreshCw className={`w-4 h-4 ${refreshing ? "animate-spin" : ""}`} />
            Refresh
          </button>
          <button className="btn btn-secondary btn-sm">
            <Download className="w-4 h-4" /> Export Report
          </button>
        </div>
      </div>

      {/* Alert */}
      <div className="flex items-center gap-3 p-3.5 rounded-xl border border-red-500/20 bg-red-500/5">
        <AlertTriangle className="w-4 h-4 text-red-400 flex-shrink-0" />
        <div className="flex-1">
          <span className="text-sm text-red-300 font-medium">Fraud Alert: </span>
          <span className="text-sm text-red-200/80">3 high-severity fraud cases detected in the last 24 hours. Immediate review required.</span>
        </div>
        <Link href="/admin/fraud" className="btn btn-sm" style={{ background: "rgba(239,68,68,0.2)", color: "#f87171", border: "1px solid rgba(239,68,68,0.3)" }}>
          Review <ChevronRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4">
        {KPI_CARDS.map((kpi, i) => {
          const Icon = kpi.icon;
          return (
            <div key={i} className="stat-card animate-slide-up" style={{ animationDelay: `${i * 0.05}s` }}>
              <div className="flex items-center justify-between mb-2">
                <div style={{ color: kpi.color }}>
                  <Icon className="w-4 h-4" />
                </div>
                <div className={`flex items-center gap-0.5 text-[10px] font-medium ${kpi.up ? "text-teal-400" : "text-red-400"}`}>
                  {kpi.up ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                </div>
              </div>
              <div className="text-xl font-bold text-white mt-1">{kpi.value}</div>
              <div className="text-[11px] text-slate-400 mt-0.5">{kpi.label}</div>
              <div className={`text-[10px] mt-1 ${kpi.up ? "text-teal-400" : "text-red-400"}`}>{kpi.change}</div>
            </div>
          );
        })}
      </div>

      {/* Main Charts Row */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
        {/* Monthly Trend */}
        <div className="xl:col-span-2 card p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="font-semibold text-white text-sm">Monthly Program Trend</h2>
              <p className="text-[11px] text-slate-500">Graduates, Employment & Benefits — Jan to Jun 2024</p>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={MONTHLY_TREND}>
              <defs>
                <linearGradient id="gGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6470f3" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#6470f3" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="eGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#14b8a6" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#14b8a6" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="bGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#f59e0b" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" />
              <XAxis dataKey="month" tick={{ fontSize: 10, fill: "#64748b" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 10, fill: "#64748b" }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ background: "#1a1d2e", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "8px", fontSize: "12px" }} />
              <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: "11px", color: "#94a3b8" }} />
              <Area type="monotone" dataKey="graduates" name="Graduates" stroke="#6470f3" strokeWidth={2} fill="url(#gGrad)" />
              <Area type="monotone" dataKey="employed" name="Employed" stroke="#14b8a6" strokeWidth={2} fill="url(#eGrad)" />
              <Area type="monotone" dataKey="benefits" name="Beneficiaries" stroke="#f59e0b" strokeWidth={2} fill="url(#bGrad)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Score Distribution */}
        <div className="card p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-white text-sm">Score Distribution</h2>
            <span className="text-[11px] text-slate-500">4,24,810 graduates</span>
          </div>
          <ResponsiveContainer width="100%" height={180}>
            <PieChart>
              <Pie data={SCORE_DISTRIBUTION} cx="50%" cy="50%" innerRadius={50} outerRadius={80}
                paddingAngle={3} dataKey="value">
                {SCORE_DISTRIBUTION.map((entry, index) => (
                  <Cell key={index} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip formatter={(v) => [`${v}%`, "Share"]}
                contentStyle={{ background: "#1a1d2e", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "8px", fontSize: "12px" }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-2 mt-2">
            {SCORE_DISTRIBUTION.map((s, i) => (
              <div key={i} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full" style={{ background: s.color }} />
                  <span className="text-[11px] text-slate-400">{s.name}</span>
                </div>
                <span className="text-[11px] font-semibold text-white">{s.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Industry Demand + Districts */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
        {/* Industry Demand vs Supply */}
        <div className="card p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="font-semibold text-white text-sm">Industry Demand vs Supply</h2>
              <p className="text-[11px] text-slate-500">Workforce gap analysis by sector</p>
            </div>
            <Link href="/admin/workforce" className="btn btn-sm btn-secondary">
              Full Report <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={INDUSTRY_DEMAND} layout="vertical" barSize={8}>
              <XAxis type="number" tick={{ fontSize: 10, fill: "#64748b" }} axisLine={false} tickLine={false} />
              <YAxis type="category" dataKey="industry" tick={{ fontSize: 10, fill: "#94a3b8" }} axisLine={false} tickLine={false} width={80} />
              <Tooltip contentStyle={{ background: "#1a1d2e", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "8px", fontSize: "12px" }} />
              <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: "11px", color: "#94a3b8" }} />
              <Bar dataKey="demand" name="Demand" fill="#6470f3" radius={[0, 4, 4, 0]} />
              <Bar dataKey="supply" name="Supply" fill="#14b8a6" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* District Performance */}
        <div className="card p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="font-semibold text-white text-sm">Top Districts — Employment Rate</h2>
              <p className="text-[11px] text-slate-500">Out of 33 districts in Telangana</p>
            </div>
            <Link href="/admin/analytics" className="btn btn-sm btn-secondary">
              View Map <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="space-y-3">
            {DISTRICT_DATA.map((d, i) => {
              const rate = Math.round((d.employed / d.graduates) * 100);
              return (
                <div key={i}>
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center gap-2">
                      <span className="text-[11px] font-semibold text-slate-500 w-5 text-right">{i + 1}</span>
                      <span className="text-sm text-slate-200">{d.district}</span>
                    </div>
                    <div className="flex items-center gap-3 text-[11px]">
                      <span className="text-slate-500">{d.graduates.toLocaleString()} graduates</span>
                      <span className="font-bold text-white">{rate}%</span>
                    </div>
                  </div>
                  <div className="progress-bar h-1.5">
                    <div className="progress-fill" style={{ width: `${rate}%`, background: rate >= 50 ? "#14b8a6" : rate >= 35 ? "#6470f3" : "#f59e0b" }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bottom Row: Fraud + Activity */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
        {/* Fraud Cases */}
        <div className="card p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="font-semibold text-white text-sm flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-red-400" /> Active Fraud Cases
              </h2>
              <p className="text-[11px] text-slate-500">Requires immediate attention</p>
            </div>
            <Link href="/admin/fraud" className="btn btn-sm" style={{ background: "rgba(239,68,68,0.1)", color: "#f87171", border: "1px solid rgba(239,68,68,0.2)" }}>
              All Cases <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="space-y-2.5">
            {FRAUD_CASES.map(fc => (
              <div key={fc.id} className="flex items-center justify-between p-3 rounded-xl border border-white/5 hover:border-red-500/20 transition-all">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-red-500/10 flex items-center justify-center">
                    <AlertTriangle className="w-4 h-4 text-red-400" />
                  </div>
                  <div>
                    <div className="text-sm font-medium text-white">{fc.graduate}</div>
                    <div className="text-[11px] text-slate-500">{fc.tcid} · {fc.date}</div>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-right">
                  <div>
                    <div className="text-sm font-bold text-red-400">{fc.score}</div>
                    <div className="text-[10px] text-slate-500">Risk Score</div>
                  </div>
                  <span className={`badge text-[10px] ${FRAUD_STATUS_COLORS[fc.status]}`}>{fc.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="card p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-white text-sm flex items-center gap-2">
              <Zap className="w-4 h-4 text-amber-400" /> Live Activity Feed
            </h2>
            <div className="flex items-center gap-1.5 text-[11px] text-teal-400">
              <span className="w-1.5 h-1.5 rounded-full bg-teal-400 animate-pulse" />
              Real-time
            </div>
          </div>
          <div className="space-y-3">
            {RECENT_ACTIVITIES.map((act, i) => {
              const Icon = act.icon;
              return (
                <div key={i} className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{ background: `${act.color}15`, border: `1px solid ${act.color}20` }}>
                    <Icon className="w-3.5 h-3.5" style={{ color: act.color }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm text-slate-300 leading-snug">{act.text}</div>
                    <div className="text-[10px] text-slate-500 mt-0.5">{act.time}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
