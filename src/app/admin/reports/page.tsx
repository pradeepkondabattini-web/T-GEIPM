"use client";

import { useState } from "react";
import { FileText, Download, Calendar, Filter, BarChart2, Users, CreditCard, AlertTriangle, RefreshCw, CheckCircle2, Clock } from "lucide-react";
import { toast } from "sonner";

const REPORT_TEMPLATES = [
  {
    id: "district_employment",
    name: "District Employment Report",
    icon: BarChart2,
    color: "#6470f3",
    description: "Employment rates, job placements, and industry breakdown by district.",
    metrics: ["Total graduates", "Employment rate", "Industry distribution", "Top 5 hiring companies"],
    formats: ["PDF", "Excel", "CSV"],
    lastGenerated: "13 Jun 2024 · 11:42 AM",
    schedule: "Weekly",
  },
  {
    id: "graduate_registry",
    name: "Graduate Registry Export",
    icon: Users,
    color: "#14b8a6",
    description: "Full graduate database export with scores, status, and verification flags.",
    metrics: ["TCID", "Name", "District", "Score", "Status", "Aadhaar Verified", "Benefit Status"],
    formats: ["Excel", "CSV"],
    lastGenerated: "13 Jun 2024 · 09:15 AM",
    schedule: "On-demand",
  },
  {
    id: "benefit_payments",
    name: "Benefit Disbursement Report",
    icon: CreditCard,
    color: "#f59e0b",
    description: "Monthly payment register with beneficiary details and PFMS references.",
    metrics: ["Beneficiary count", "Total disbursed", "Failed payments", "Plan breakdown"],
    formats: ["PDF", "Excel"],
    lastGenerated: "01 Jun 2024 · 08:00 AM",
    schedule: "Monthly",
  },
  {
    id: "fraud_report",
    name: "Fraud Investigation Report",
    icon: AlertTriangle,
    color: "#ef4444",
    description: "All flagged cases with risk scores, triggered rules, and resolution status.",
    metrics: ["Open cases", "Risk level distribution", "Funds at risk", "Resolved cases"],
    formats: ["PDF"],
    lastGenerated: "12 Jun 2024 · 03:30 PM",
    schedule: "Weekly",
  },
  {
    id: "assessment_report",
    name: "Assessment Performance Report",
    icon: BarChart2,
    color: "#a78bfa",
    description: "Assessment completion rates, score distributions, and pass/fail analysis.",
    metrics: ["Completion rate", "Average score", "Pass rate", "District-wise breakdown"],
    formats: ["PDF", "Excel", "CSV"],
    lastGenerated: "10 Jun 2024 · 02:15 PM",
    schedule: "Monthly",
  },
  {
    id: "workforce_intel",
    name: "Workforce Intelligence Report",
    icon: BarChart2,
    color: "#22c55e",
    description: "Industry demand vs graduate supply analysis with skill gap matrix.",
    metrics: ["Demand index by industry", "Skill gaps", "Forecast projections"],
    formats: ["PDF", "Excel"],
    lastGenerated: "07 Jun 2024 · 10:00 AM",
    schedule: "Monthly",
  },
];

const RECENT_REPORTS = [
  { name: "District Employment Report — Jun 2024", size: "2.4 MB", format: "PDF", generated: "13 Jun, 11:42 AM", status: "READY" },
  { name: "Graduate Registry — Hyderabad District", size: "1.8 MB", format: "CSV", generated: "13 Jun, 09:15 AM", status: "READY" },
  { name: "Fraud Report — Weekly", size: "890 KB", format: "PDF", generated: "12 Jun, 03:30 PM", status: "READY" },
  { name: "Benefit Disbursement — May 2024", size: "3.1 MB", format: "Excel", generated: "01 Jun, 08:00 AM", status: "READY" },
  { name: "Assessment Report — Q2 2024", size: "1.2 MB", format: "PDF", generated: "10 Jun, 02:15 PM", status: "READY" },
];

export default function AdminReportsPage() {
  const [selected, setSelected] = useState(REPORT_TEMPLATES[0]);
  const [dateFrom, setDateFrom] = useState("2024-06-01");
  const [dateTo, setDateTo] = useState("2024-06-13");
  const [district, setDistrict] = useState("All Districts");
  const [format, setFormat] = useState("PDF");
  const [generating, setGenerating] = useState(false);

  const handleGenerate = () => {
    setGenerating(true);
    setTimeout(() => {
      setGenerating(false);
      toast.success(`${selected.name} generated successfully!`);
    }, 2500);
  };

  return (
    <div className="space-y-5 max-w-screen-xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-white">Reports & Export</h1>
          <p className="text-sm text-slate-400">Generate, schedule, and download analytics reports</p>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
        {/* Report Templates */}
        <div className="xl:col-span-1 space-y-3">
          <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Report Templates</div>
          {REPORT_TEMPLATES.map(tmpl => {
            const Icon = tmpl.icon;
            return (
              <div key={tmpl.id}
                className={`card p-4 cursor-pointer transition-all ${selected.id === tmpl.id ? "border-indigo-500/40 bg-indigo-500/5" : ""}`}
                onClick={() => { setSelected(tmpl); setFormat(tmpl.formats[0]); }}>
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{ background: `${tmpl.color}15`, border: `1px solid ${tmpl.color}25` }}>
                    <Icon className="w-4 h-4" style={{ color: tmpl.color }} />
                  </div>
                  <div>
                    <div className="font-medium text-sm text-white">{tmpl.name}</div>
                    <div className="text-[11px] text-slate-500 mt-0.5">Last: {tmpl.lastGenerated}</div>
                    <div className="flex gap-1.5 mt-1.5">
                      {tmpl.formats.map(f => (
                        <span key={f} className="badge badge-gray text-[9px]">{f}</span>
                      ))}
                      <span className="badge badge-brand text-[9px]">{tmpl.schedule}</span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Report Config + Generator */}
        <div className="xl:col-span-2 space-y-4">
          <div className="card p-6">
            {(() => {
              const Icon = selected.icon;
              return (
                <>
                  <div className="flex items-start gap-3 mb-5">
                    <div className="w-11 h-11 rounded-xl flex items-center justify-center"
                      style={{ background: `${selected.color}15`, border: `1px solid ${selected.color}25` }}>
                      <Icon className="w-5 h-5" style={{ color: selected.color }} />
                    </div>
                    <div>
                      <h2 className="font-bold text-white">{selected.name}</h2>
                      <p className="text-sm text-slate-400 mt-0.5">{selected.description}</p>
                    </div>
                  </div>

                  {/* Metrics included */}
                  <div className="mb-5">
                    <div className="text-xs text-slate-500 uppercase font-semibold tracking-wider mb-2">Included Metrics</div>
                    <div className="flex flex-wrap gap-1.5">
                      {selected.metrics.map(m => (
                        <span key={m} className="flex items-center gap-1 text-xs px-2.5 py-1 rounded-full bg-white/4 border border-white/8 text-slate-300">
                          <CheckCircle2 className="w-3 h-3 text-teal-400" /> {m}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Report Config */}
                  <div className="grid grid-cols-2 gap-4 mb-5">
                    <div className="input-group">
                      <label className="input-label">Date From</label>
                      <input type="date" className="input text-sm" value={dateFrom} onChange={e => setDateFrom(e.target.value)} />
                    </div>
                    <div className="input-group">
                      <label className="input-label">Date To</label>
                      <input type="date" className="input text-sm" value={dateTo} onChange={e => setDateTo(e.target.value)} />
                    </div>
                    <div className="input-group">
                      <label className="input-label">District Filter</label>
                      <select className="input text-sm" value={district} onChange={e => setDistrict(e.target.value)}>
                        <option>All Districts</option>
                        <option>Hyderabad</option>
                        <option>Rangareddy</option>
                        <option>Karimnagar</option>
                        <option>Warangal Urban</option>
                        <option>Nizamabad</option>
                      </select>
                    </div>
                    <div className="input-group">
                      <label className="input-label">Output Format</label>
                      <div className="flex gap-2">
                        {selected.formats.map(f => (
                          <button key={f} onClick={() => setFormat(f)}
                            className={`btn btn-sm flex-1 ${format === f ? "btn-primary" : "btn-ghost border border-white/10"}`}>
                            {f}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <button onClick={handleGenerate} disabled={generating} className="btn btn-primary w-full">
                    {generating
                      ? <><RefreshCw className="w-4 h-4 animate-spin" /> Generating Report…</>
                      : <><FileText className="w-4 h-4" /> Generate {format} Report</>}
                  </button>
                </>
              );
            })()}
          </div>

          {/* Recent Reports */}
          <div className="card p-5">
            <h2 className="font-semibold text-white text-sm mb-4">Recent Reports</h2>
            <div className="space-y-2">
              {RECENT_REPORTS.map((r, i) => (
                <div key={i} className="flex items-center justify-between p-3 rounded-xl border border-white/5 hover:border-indigo-500/20 transition-all group">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center"
                      style={{ background: r.format === "PDF" ? "rgba(239,68,68,0.1)" : r.format === "Excel" ? "rgba(34,197,94,0.1)" : "rgba(100,112,243,0.1)" }}>
                      <FileText className="w-4 h-4" style={{ color: r.format === "PDF" ? "#ef4444" : r.format === "Excel" ? "#22c55e" : "#6470f3" }} />
                    </div>
                    <div>
                      <div className="text-sm text-slate-200">{r.name}</div>
                      <div className="text-[10px] text-slate-500">{r.generated} · {r.size} · {r.format}</div>
                    </div>
                  </div>
                  <button className="btn btn-ghost btn-sm opacity-0 group-hover:opacity-100 transition-opacity">
                    <Download className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
