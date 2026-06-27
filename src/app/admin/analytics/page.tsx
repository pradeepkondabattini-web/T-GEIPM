"use client";

import { useState } from "react";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  AreaChart, Area, CartesianGrid, Legend, ScatterChart, Scatter,
  PieChart, Pie, Cell, RadarChart, Radar, PolarGrid, PolarAngleAxis
} from "recharts";
import { TrendingUp, TrendingDown, Download, Filter, Map } from "lucide-react";

// ── Telangana district data ─────────────────────────────────────
const DISTRICT_DATA = [
  { district: "Hyderabad", graduates: 85420, employed: 42100, onBenefits: 18200, avgScore: 68, employmentRate: 49, topIndustry: "IT/ITES" },
  { district: "Rangareddy", graduates: 42180, employed: 18900, onBenefits: 12400, avgScore: 62, employmentRate: 45, topIndustry: "IT/ITES" },
  { district: "Medchal-Malkajgiri", graduates: 31200, employed: 12800, onBenefits: 9600, avgScore: 58, employmentRate: 41, topIndustry: "Manufacturing" },
  { district: "Karimnagar", graduates: 28640, employed: 9800, onBenefits: 11200, avgScore: 52, employmentRate: 34, topIndustry: "Healthcare" },
  { district: "Warangal Urban", graduates: 31200, employed: 11200, onBenefits: 12100, avgScore: 55, employmentRate: 36, topIndustry: "Education" },
  { district: "Nizamabad", graduates: 19800, employed: 6200, onBenefits: 8600, avgScore: 48, employmentRate: 31, topIndustry: "Agriculture" },
  { district: "Nalgonda", graduates: 22100, employed: 7400, onBenefits: 9200, avgScore: 50, employmentRate: 33, topIndustry: "Manufacturing" },
  { district: "Mahbubnagar", graduates: 18600, employed: 5100, onBenefits: 8400, avgScore: 46, employmentRate: 27, topIndustry: "Agriculture" },
  { district: "Khammam", graduates: 16800, employed: 5400, onBenefits: 7200, avgScore: 49, employmentRate: 32, topIndustry: "Mining" },
  { district: "Adilabad", graduates: 12400, employed: 3200, onBenefits: 5800, avgScore: 42, employmentRate: 26, topIndustry: "Agriculture" },
  { district: "Medak", graduates: 14200, employed: 4100, onBenefits: 6400, avgScore: 44, employmentRate: 29, topIndustry: "Manufacturing" },
  { district: "Sangareddy", graduates: 16500, employed: 5600, onBenefits: 7100, avgScore: 51, employmentRate: 34, topIndustry: "IT/ITES" },
];

const MONTHLY_TREND = [
  { month: "Jan", registered: 18200, employed: 4200, benefits: 12100, assessments: 8200 },
  { month: "Feb", registered: 22400, employed: 5800, benefits: 14200, assessments: 11400 },
  { month: "Mar", registered: 28600, employed: 8100, benefits: 17500, assessments: 15600 },
  { month: "Apr", registered: 35100, employed: 11300, benefits: 20200, assessments: 19800 },
  { month: "May", registered: 41500, employed: 15600, benefits: 22800, assessments: 24200 },
  { month: "Jun", registered: 48200, employed: 19800, benefits: 24600, assessments: 28400 },
];

const INDUSTRY_DEMAND = [
  { industry: "IT/ITES", demand: 92, supply: 68, gap: 24 },
  { industry: "Healthcare", demand: 78, supply: 55, gap: 23 },
  { industry: "Manufacturing", demand: 65, supply: 48, gap: 17 },
  { industry: "BFSI", demand: 58, supply: 42, gap: 16 },
  { industry: "Logistics", demand: 52, supply: 38, gap: 14 },
  { industry: "Education", demand: 45, supply: 52, gap: -7 },
  { industry: "Agriculture", demand: 38, supply: 68, gap: -30 },
];

const DEGREE_DISTRIBUTION = [
  { name: "B.Tech/B.E.", value: 38, color: "#6470f3" },
  { name: "B.Sc", value: 18, color: "#14b8a6" },
  { name: "B.Com", value: 15, color: "#f59e0b" },
  { name: "MBA", value: 10, color: "#22c55e" },
  { name: "M.Tech", value: 8, color: "#a78bfa" },
  { name: "Diploma", value: 7, color: "#f97316" },
  { name: "Others", value: 4, color: "#64748b" },
];

const SCORE_BANDS = [
  { band: "HIGH (70–100)", count: 118600, color: "#14b8a6", pct: 28 },
  { band: "MEDIUM (50–69)", count: 148500, color: "#6470f3", pct: 35 },
  { band: "LOW (30–49)", count: 101900, color: "#f59e0b", pct: 24 },
  { band: "AT_RISK (<30)", count: 55800, color: "#ef4444", pct: 13 },
];

const TABS = ["District Performance", "Trend Analysis", "Industry Demand", "Score Distribution"] as const;

export default function AdminAnalyticsPage() {
  const [tab, setTab] = useState<typeof TABS[number]>("District Performance");
  const [heatMetric, setHeatMetric] = useState<"employmentRate" | "avgScore" | "onBenefits">("employmentRate");

  const heatColor = (val: number, metric: string) => {
    if (metric === "employmentRate") {
      if (val >= 45) return "#14b8a6";
      if (val >= 35) return "#6470f3";
      if (val >= 25) return "#f59e0b";
      return "#ef4444";
    }
    if (metric === "avgScore") {
      if (val >= 60) return "#14b8a6";
      if (val >= 50) return "#6470f3";
      if (val >= 40) return "#f59e0b";
      return "#ef4444";
    }
    return "#6470f3";
  };

  return (
    <div className="space-y-6 max-w-screen-2xl mx-auto">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-xl font-bold text-white">Analytics & Intelligence</h1>
          <p className="text-sm text-slate-400">Telangana State · Real-time program analytics</p>
        </div>
        <div className="flex gap-2">
          <button className="btn btn-secondary btn-sm"><Download className="w-4 h-4" /> Export Report</button>
        </div>
      </div>

      {/* KPI Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Total Graduates", value: "4,24,810", change: "+12,420", up: true, color: "#6470f3" },
          { label: "Employed (YTD)", value: "1,82,340", change: "+8,900", up: true, color: "#14b8a6" },
          { label: "Active Beneficiaries", value: "98,210", change: "-2,100", up: false, color: "#f59e0b" },
          { label: "Avg. Employability Score", value: "54.2", change: "+3.1 pts", up: true, color: "#22c55e" },
        ].map((kpi, i) => (
          <div key={i} className="stat-card p-4">
            <div className="text-xs text-slate-400 mb-2">{kpi.label}</div>
            <div className="text-2xl font-bold text-white">{kpi.value}</div>
            <div className={`flex items-center gap-1 text-xs mt-1 ${kpi.up ? "text-teal-400" : "text-red-400"}`}>
              {kpi.up ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
              {kpi.change} this month
            </div>
          </div>
        ))}
      </div>

      {/* Tab Navigation */}
      <div className="tab-list flex-wrap">
        {TABS.map(t => (
          <button key={t} className={`tab-item text-xs ${tab === t ? "active" : ""}`} onClick={() => setTab(t)}>{t}</button>
        ))}
      </div>

      {/* Tab: District Performance */}
      {tab === "District Performance" && (
        <div className="space-y-5">
          {/* Heatmap Legend + Toggle */}
          <div className="card p-5">
            <div className="flex items-center justify-between mb-4 flex-wrap gap-3">
              <div>
                <h2 className="font-semibold text-white text-sm flex items-center gap-2">
                  <Map className="w-4 h-4 text-indigo-400" /> District Heatmap
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">Click a district for details</p>
              </div>
              <div className="tab-list">
                {(["employmentRate", "avgScore", "onBenefits"] as const).map(m => (
                  <button key={m} className={`tab-item text-[11px] ${heatMetric === m ? "active" : ""}`}
                    onClick={() => setHeatMetric(m)}>
                    {m === "employmentRate" ? "Employment %" : m === "avgScore" ? "Avg Score" : "On Benefits"}
                  </button>
                ))}
              </div>
            </div>

            {/* Simulated Telangana district grid heatmap */}
            <div className="grid grid-cols-3 md:grid-cols-4 xl:grid-cols-6 gap-2">
              {DISTRICT_DATA.map(d => {
                const val = d[heatMetric];
                const color = heatColor(typeof val === "number" ? val : 0, heatMetric);
                return (
                  <div key={d.district}
                    className="relative rounded-xl p-3 border border-white/5 cursor-pointer hover:scale-105 transition-all text-center"
                    style={{ background: `${color}18`, borderColor: `${color}30` }}>
                    <div className="text-[10px] text-slate-400 truncate">{d.district}</div>
                    <div className="text-lg font-bold mt-1" style={{ color }}>
                      {heatMetric === "onBenefits" ? (d.onBenefits / 1000).toFixed(1) + "K" : val + (heatMetric === "employmentRate" ? "%" : "")}
                    </div>
                    <div className="text-[9px] text-slate-600 mt-0.5">
                      {d.graduates.toLocaleString()} grads
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Legend */}
            <div className="flex items-center gap-6 mt-4 text-[11px] text-slate-500">
              <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-sm bg-teal-500" /> High</span>
              <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-sm bg-indigo-500" /> Medium</span>
              <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-sm bg-amber-500" /> Low</span>
              <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-sm bg-red-500" /> At Risk</span>
            </div>
          </div>

          {/* District Bar Chart */}
          <div className="card p-5">
            <h2 className="font-semibold text-white text-sm mb-4">Employment Rate by District (Top 12)</h2>
            <ResponsiveContainer width="100%" height={240}>
              <BarChart data={DISTRICT_DATA} layout="vertical" barSize={10} margin={{ left: 80 }}>
                <XAxis type="number" domain={[0, 60]} tick={{ fontSize: 10, fill: "#64748b" }} axisLine={false} tickLine={false} tickFormatter={v => `${v}%`} />
                <YAxis type="category" dataKey="district" tick={{ fontSize: 10, fill: "#94a3b8" }} axisLine={false} tickLine={false} width={80} />
                <Tooltip formatter={(v) => [`${v}%`, "Employment Rate"]} contentStyle={{ background: "#1a1d2e", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "8px", fontSize: "12px" }} />
                <Bar dataKey="employmentRate" radius={[0, 4, 4, 0]}>
                  {DISTRICT_DATA.map((entry, index) => (
                    <Cell key={index} fill={heatColor(entry.employmentRate, "employmentRate")} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {/* Tab: Trend Analysis */}
      {tab === "Trend Analysis" && (
        <div className="space-y-5">
          <div className="card p-5">
            <h2 className="font-semibold text-white text-sm mb-4">6-Month Program Trend</h2>
            <ResponsiveContainer width="100%" height={280}>
              <AreaChart data={MONTHLY_TREND}>
                <defs>
                  {["#6470f3", "#14b8a6", "#f59e0b", "#a78bfa"].map((color, i) => (
                    <linearGradient key={i} id={`grad${i}`} x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor={color} stopOpacity={0.3} />
                      <stop offset="95%" stopColor={color} stopOpacity={0} />
                    </linearGradient>
                  ))}
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" />
                <XAxis dataKey="month" tick={{ fontSize: 10, fill: "#64748b" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 10, fill: "#64748b" }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ background: "#1a1d2e", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "8px", fontSize: "12px" }} />
                <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: "11px", color: "#94a3b8" }} />
                <Area type="monotone" dataKey="registered" name="Registered" stroke="#6470f3" strokeWidth={2} fill="url(#grad0)" />
                <Area type="monotone" dataKey="employed" name="Employed" stroke="#14b8a6" strokeWidth={2} fill="url(#grad1)" />
                <Area type="monotone" dataKey="benefits" name="Beneficiaries" stroke="#f59e0b" strokeWidth={2} fill="url(#grad2)" />
                <Area type="monotone" dataKey="assessments" name="Assessments" stroke="#a78bfa" strokeWidth={2} fill="url(#grad3)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { label: "Month-over-Month Growth", value: "+16.2%", sub: "Graduate registrations", color: "#6470f3", up: true },
              { label: "Employment Rate", value: "43.1%", sub: "Of all registered graduates", color: "#14b8a6", up: true },
              { label: "Benefit Utilization", value: "25.3%", sub: "Receiving monthly support", color: "#f59e0b", up: false },
            ].map((m, i) => (
              <div key={i} className="stat-card p-4 text-center">
                <div className="text-3xl font-bold" style={{ color: m.color }}>{m.value}</div>
                <div className="text-sm font-semibold text-white mt-1">{m.label}</div>
                <div className="text-xs text-slate-500 mt-0.5">{m.sub}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab: Industry Demand */}
      {tab === "Industry Demand" && (
        <div className="space-y-5">
          <div className="card p-5">
            <h2 className="font-semibold text-white text-sm mb-1">Workforce Demand vs Supply by Industry</h2>
            <p className="text-xs text-slate-500 mb-4">Normalised index (100 = perfect balance)</p>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={INDUSTRY_DEMAND} barGap={4} barSize={18}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" />
                <XAxis dataKey="industry" tick={{ fontSize: 10, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 10, fill: "#64748b" }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ background: "#1a1d2e", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "8px", fontSize: "12px" }} />
                <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: "11px", color: "#94a3b8" }} />
                <Bar dataKey="demand" name="Market Demand" fill="#6470f3" radius={[4, 4, 0, 0]} />
                <Bar dataKey="supply" name="Graduate Supply" fill="#14b8a6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="card p-5">
            <h2 className="font-semibold text-white text-sm mb-4">Gap Analysis</h2>
            <div className="space-y-3">
              {INDUSTRY_DEMAND.map(ind => (
                <div key={ind.industry}>
                  <div className="flex items-center justify-between text-sm mb-1.5">
                    <span className="text-slate-300">{ind.industry}</span>
                    <span className={`font-bold ${ind.gap > 0 ? "text-red-400" : "text-teal-400"}`}>
                      {ind.gap > 0 ? `Shortage: ${ind.gap}` : `Surplus: ${Math.abs(ind.gap)}`}
                    </span>
                  </div>
                  <div className="relative h-5 rounded-full overflow-hidden bg-white/5">
                    <div className="h-full rounded-full bg-indigo-500/30 absolute top-0 left-0"
                      style={{ width: `${ind.demand}%` }} />
                    <div className="h-full rounded-full absolute top-0 left-0 transition-all"
                      style={{ width: `${ind.supply}%`, background: ind.gap > 0 ? "#ef4444" : "#14b8a6", opacity: 0.7 }} />
                    <span className="absolute right-2 top-0 h-full flex items-center text-[10px] text-white font-medium">
                      D:{ind.demand} / S:{ind.supply}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Tab: Score Distribution */}
      {tab === "Score Distribution" && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <div className="card p-5">
            <h2 className="font-semibold text-white text-sm mb-4">Score Band Distribution</h2>
            <div className="space-y-4">
              {SCORE_BANDS.map(band => (
                <div key={band.band}>
                  <div className="flex justify-between text-sm mb-1.5">
                    <span className="text-slate-300">{band.band}</span>
                    <span className="text-white font-semibold">{band.pct}% ({band.count.toLocaleString()})</span>
                  </div>
                  <div className="progress-bar h-4 rounded-lg">
                    <div className="progress-fill h-full rounded-lg flex items-center justify-end pr-2"
                      style={{ width: `${band.pct}%`, background: band.color }}>
                      <span className="text-[10px] text-white font-bold">{band.pct}%</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="card p-5">
            <h2 className="font-semibold text-white text-sm mb-4">Degree Distribution</h2>
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie data={DEGREE_DISTRIBUTION} cx="50%" cy="50%" innerRadius={55} outerRadius={85} paddingAngle={3} dataKey="value">
                  {DEGREE_DISTRIBUTION.map((e, i) => <Cell key={i} fill={e.color} />)}
                </Pie>
                <Tooltip formatter={(v) => [`${v}%`, ""]} contentStyle={{ background: "#1a1d2e", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "8px", fontSize: "12px" }} />
              </PieChart>
            </ResponsiveContainer>
            <div className="grid grid-cols-2 gap-2 mt-2">
              {DEGREE_DISTRIBUTION.map(d => (
                <div key={d.name} className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: d.color }} />
                  <span className="text-[11px] text-slate-400">{d.name} ({d.value}%)</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
