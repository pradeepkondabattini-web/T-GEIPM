"use client";
import { useState } from "react";
import { TrendingUp, TrendingDown, Zap, MapPin, BarChart2 } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Cell, ScatterChart, Scatter, ZAxis } from "recharts";

const SKILL_DEMAND = [
  { skill: "Python", demand: 9200, supply: 5100, gap: 4100, trend: "up" },
  { skill: "Cloud (AWS/GCP)", demand: 8800, supply: 2200, gap: 6600, trend: "up" },
  { skill: "Data Analytics", demand: 7400, supply: 4800, gap: 2600, trend: "up" },
  { skill: "React.js", demand: 6200, supply: 3900, gap: 2300, trend: "up" },
  { skill: "Machine Learning", demand: 5800, supply: 1400, gap: 4400, trend: "up" },
  { skill: "Java/Spring Boot", demand: 5400, supply: 4200, gap: 1200, trend: "stable" },
  { skill: "SQL/PostgreSQL", demand: 4800, supply: 5100, gap: -300, trend: "down" },
  { skill: "Communication", demand: 12000, supply: 8200, gap: 3800, trend: "up" },
  { skill: "Excel", demand: 6800, supply: 9200, gap: -2400, trend: "down" },
  { skill: "AutoCAD", demand: 2100, supply: 3200, gap: -1100, trend: "down" },
];

const DISTRICT_FORECAST = [
  { district: "Hyderabad", current: 49, forecast_2025: 56, forecast_2026: 62, jobs_opening: 18400 },
  { district: "Rangareddy", current: 45, forecast_2025: 52, forecast_2026: 58, jobs_opening: 9200 },
  { district: "Karimnagar", current: 34, forecast_2025: 39, forecast_2026: 44, jobs_opening: 4100 },
  { district: "Warangal", current: 36, forecast_2025: 41, forecast_2026: 48, jobs_opening: 4800 },
  { district: "Nizamabad", current: 31, forecast_2025: 35, forecast_2026: 40, jobs_opening: 2800 },
  { district: "Nalgonda", current: 33, forecast_2025: 38, forecast_2026: 43, jobs_opening: 3200 },
];

const TOOLTIP_STYLE = { background: "#1a1d2e", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "8px", fontSize: "12px" };

export default function WorkforcePage() {
  const [view, setView] = useState<"skills" | "forecast" | "insights">("skills");
  const surplus = SKILL_DEMAND.filter(s => s.gap < 0);
  const shortage = SKILL_DEMAND.filter(s => s.gap > 0).sort((a, b) => b.gap - a.gap);

  return (
    <div className="max-w-6xl mx-auto space-y-5">
      <div>
        <h1 className="text-xl font-bold text-white">Workforce Intelligence</h1>
        <p className="text-sm text-slate-400">Skill demand forecasts · Industry gap analysis · Employment projections</p>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          { label: "Critical Skill Shortages", value: shortage.length, color: "#ef4444", sub: "industries" },
          { label: "Skill Surpluses", value: surplus.length, color: "#f59e0b", sub: "risk of oversupply" },
          { label: "Jobs Opening (2025)", value: "46.5K", color: "#14b8a6", sub: "estimated new roles" },
          { label: "Training Gap (graduates)", value: "88,200", color: "#6470f3", sub: "need upskilling" },
        ].map((k, i) => (
          <div key={i} className="stat-card p-4">
            <div className="text-2xl font-bold" style={{ color: k.color }}>{k.value}</div>
            <div className="text-xs font-semibold text-white mt-1">{k.label}</div>
            <div className="text-[10px] text-slate-500">{k.sub}</div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="tab-list">
        {(["skills", "forecast", "insights"] as const).map(t => (
          <button key={t} className={`tab-item capitalize ${view === t ? "active" : ""}`} onClick={() => setView(t)}>
            {t === "skills" ? "Skill Gap Matrix" : t === "forecast" ? "District Forecast" : "Insights"}
          </button>
        ))}
      </div>

      {view === "skills" && (
        <div className="space-y-4">
          <div className="card p-5">
            <h2 className="font-semibold text-white text-sm mb-4">Skill Demand vs Graduate Supply</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={SKILL_DEMAND} barGap={3} barSize={14}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" />
                <XAxis dataKey="skill" tick={{ fontSize: 9, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 10, fill: "#64748b" }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={TOOLTIP_STYLE} />
                <Bar dataKey="demand" name="Market Demand" fill="#6470f3" radius={[3, 3, 0, 0]} />
                <Bar dataKey="supply" name="Graduate Supply" fill="#14b8a6" radius={[3, 3, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="card p-5">
              <h2 className="font-semibold text-red-400 text-sm mb-3 flex items-center gap-2">
                <TrendingUp className="w-4 h-4" /> Critical Shortages
              </h2>
              <div className="space-y-2.5">
                {shortage.slice(0, 5).map(s => (
                  <div key={s.skill}>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-slate-300">{s.skill}</span>
                      <span className="text-red-400 font-bold">+{s.gap.toLocaleString()} needed</span>
                    </div>
                    <div className="h-2 rounded-full bg-white/5 overflow-hidden">
                      <div className="h-full bg-red-500/70 rounded-full" style={{ width: `${Math.min((s.supply / s.demand) * 100, 100)}%` }} />
                    </div>
                    <div className="text-[10px] text-slate-500 mt-0.5">{s.supply.toLocaleString()} available / {s.demand.toLocaleString()} needed</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="card p-5">
              <h2 className="font-semibold text-amber-400 text-sm mb-3 flex items-center gap-2">
                <TrendingDown className="w-4 h-4" /> Surplus Skills (Risk)
              </h2>
              <div className="space-y-2.5">
                {surplus.map(s => (
                  <div key={s.skill}>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-slate-300">{s.skill}</span>
                      <span className="text-amber-400 font-bold">{Math.abs(s.gap).toLocaleString()} excess</span>
                    </div>
                    <div className="h-2 rounded-full bg-white/5 overflow-hidden">
                      <div className="h-full bg-amber-500/70 rounded-full" style={{ width: `${Math.min((s.supply / s.demand) * 80, 100)}%` }} />
                    </div>
                    <div className="text-[10px] text-slate-500 mt-0.5">{s.supply.toLocaleString()} available / {s.demand.toLocaleString()} needed</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {view === "forecast" && (
        <div className="card p-5">
          <h2 className="font-semibold text-white text-sm mb-4">Employment Rate Forecast by District</h2>
          <ResponsiveContainer width="100%" height={320}>
            <BarChart data={DISTRICT_FORECAST} barGap={3} barSize={16}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" />
              <XAxis dataKey="district" tick={{ fontSize: 10, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
              <YAxis domain={[0, 70]} tick={{ fontSize: 10, fill: "#64748b" }} axisLine={false} tickLine={false} tickFormatter={v => `${v}%`} />
              <Tooltip contentStyle={TOOLTIP_STYLE} formatter={(v) => [`${v}%`, ""]} />
              <Bar dataKey="current" name="Current (2024)" fill="#6470f3" radius={[3, 3, 0, 0]} />
              <Bar dataKey="forecast_2025" name="Forecast 2025" fill="#14b8a6" radius={[3, 3, 0, 0]} />
              <Bar dataKey="forecast_2026" name="Forecast 2026" fill="#22c55e" radius={[3, 3, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}

      {view === "insights" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            { icon: Zap, color: "#6470f3", title: "Top Insight", body: "Cloud computing skills show the highest demand-supply gap (+6,600 graduates needed). Recommend launching 3 new AWS certification cohorts through TSRJC by Q3 2024." },
            { icon: TrendingUp, color: "#14b8a6", title: "Growth Opportunity", body: "Hyderabad's employment rate is projected to rise from 49% to 62% by 2026, creating 18,400 new entry-level positions — primarily in IT/ITES and BFSI sectors." },
            { icon: BarChart2, color: "#f59e0b", title: "Skill Mismatch Alert", body: "Excel has a surplus of 2,400 trained graduates. Course enrollments for Excel should be redirected toward Power BI and SQL, which are in shortage." },
            { icon: MapPin, color: "#22c55e", title: "Geographic Focus", body: "Mahbubnagar and Adilabad have the lowest employment rates (26–27%). Targeted industry partnerships and transport subsidies recommended for these districts." },
          ].map((ins, i) => {
            const Icon = ins.icon;
            return (
              <div key={i} className="card p-5">
                <div className="flex items-center gap-2 mb-3">
                  <Icon className="w-4 h-4" style={{ color: ins.color }} />
                  <h3 className="font-semibold text-white text-sm">{ins.title}</h3>
                </div>
                <p className="text-sm text-slate-300 leading-relaxed">{ins.body}</p>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
