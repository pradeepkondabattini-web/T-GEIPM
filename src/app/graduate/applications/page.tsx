"use client";

import { useState } from "react";
import { Building2, ChevronRight, Search, Filter, Eye, MessageSquare } from "lucide-react";

const APPLICATIONS = [
  { id: "app_001", company: "Cyient Ltd", role: "Junior Software Developer", logo: "CY", applied: "10 Jun 2024", status: "INTERVIEW", salary: "4-6 LPA", contact: "hr@cyient.com" },
  { id: "app_002", company: "TCS", role: "Data Analyst", logo: "TC", applied: "08 Jun 2024", status: "SHORTLISTED", salary: "3.5-5 LPA", contact: "talent@tcs.com" },
  { id: "app_003", company: "HCL Technologies", role: "Software Engineer", logo: "HC", applied: "05 Jun 2024", status: "APPLIED", salary: "3-5 LPA", contact: "careers@hcl.com" },
  { id: "app_004", company: "Infosys", role: "Systems Engineer", logo: "IF", applied: "01 Jun 2024", status: "REJECTED", salary: "3-4 LPA", contact: "—" },
  { id: "app_005", company: "Wipro", role: "Test Analyst", logo: "WP", applied: "28 May 2024", status: "APPLIED", salary: "3-4 LPA", contact: "jobs@wipro.com" },
  { id: "app_006", company: "Deloitte India", role: "Analyst Trainee", logo: "DL", applied: "20 May 2024", status: "OFFERED", salary: "5-7 LPA", contact: "hr@deloitte.in" },
  { id: "app_007", company: "Capgemini", role: "Associate Software Engineer", logo: "CG", applied: "15 May 2024", status: "WITHDRAWN", salary: "3.5-5 LPA", contact: "—" },
];

const STATUS_CONFIG: Record<string, { label: string; badge: string; step: number }> = {
  APPLIED:     { label: "Applied",     badge: "badge-gray",   step: 1 },
  SHORTLISTED: { label: "Shortlisted", badge: "badge-brand",  step: 2 },
  INTERVIEW:   { label: "Interview",   badge: "badge-teal",   step: 3 },
  OFFERED:     { label: "Offered",     badge: "badge-green",  step: 4 },
  HIRED:       { label: "Hired",       badge: "badge-green",  step: 5 },
  REJECTED:    { label: "Rejected",    badge: "badge-red",    step: 0 },
  WITHDRAWN:   { label: "Withdrawn",   badge: "badge-gray",   step: 0 },
};

const STEPS = ["Applied", "Shortlisted", "Interview", "Offered", "Hired"];

export default function ApplicationsPage() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("ALL");
  const [selected, setSelected] = useState(APPLICATIONS[0]);

  const filtered = APPLICATIONS.filter(a =>
    (a.role.toLowerCase().includes(search.toLowerCase()) || a.company.toLowerCase().includes(search.toLowerCase())) &&
    (filter === "ALL" || a.status === filter)
  );

  const counts = {
    total: APPLICATIONS.length,
    shortlisted: APPLICATIONS.filter(a => a.status === "SHORTLISTED").length,
    interview: APPLICATIONS.filter(a => a.status === "INTERVIEW").length,
    offered: APPLICATIONS.filter(a => a.status === "OFFERED").length,
  };

  return (
    <div className="max-w-7xl mx-auto space-y-5">
      <div>
        <h1 className="text-xl font-bold text-white">My Applications</h1>
        <p className="text-sm text-slate-400">Track the status of all your job applications</p>
      </div>

      {/* Funnel */}
      <div className="grid grid-cols-4 gap-3">
        {[
          { label: "Total Applied", value: counts.total, color: "#6470f3" },
          { label: "Shortlisted", value: counts.shortlisted, color: "#8195f8" },
          { label: "In Interview", value: counts.interview, color: "#14b8a6" },
          { label: "Offered", value: counts.offered, color: "#22c55e" },
        ].map((s, i) => (
          <div key={i} className="stat-card text-center p-4">
            <div className="text-2xl font-bold" style={{ color: s.color }}>{s.value}</div>
            <div className="text-xs text-slate-400 mt-1">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
        {/* List */}
        <div className="lg:col-span-2 space-y-3">
          <div className="flex gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input className="input pl-9 text-sm" placeholder="Search..." value={search} onChange={e => setSearch(e.target.value)} />
            </div>
            <select className="input w-36 text-sm" value={filter} onChange={e => setFilter(e.target.value)}>
              <option value="ALL">All</option>
              <option value="APPLIED">Applied</option>
              <option value="SHORTLISTED">Shortlisted</option>
              <option value="INTERVIEW">Interview</option>
              <option value="OFFERED">Offered</option>
              <option value="REJECTED">Rejected</option>
            </select>
          </div>
          <div className="space-y-2 max-h-[560px] overflow-y-auto pr-1">
            {filtered.map(app => {
              const cfg = STATUS_CONFIG[app.status];
              return (
                <div key={app.id}
                  className={`card p-4 cursor-pointer transition-all ${selected.id === app.id ? "border-indigo-500/40 bg-indigo-500/5" : ""}`}
                  onClick={() => setSelected(app)}>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xs font-bold flex-shrink-0"
                      style={{ background: "rgba(100,112,243,0.15)", color: "#8195f8" }}>
                      {app.logo}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-medium text-sm text-white truncate">{app.role}</div>
                      <div className="text-xs text-slate-400 flex items-center gap-1">
                        <Building2 className="w-3 h-3" /> {app.company}
                      </div>
                      <div className="flex items-center justify-between mt-1.5">
                        <span className="text-[10px] text-slate-500">{app.applied}</span>
                        <span className={`badge text-[10px] ${cfg.badge}`}>{cfg.label}</span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Detail */}
        <div className="lg:col-span-3 card p-6 sticky top-20">
          {(() => {
            const cfg = STATUS_CONFIG[selected.status];
            const isActive = cfg.step > 0;
            return (
              <>
                <div className="flex items-start gap-4 mb-6">
                  <div className="w-14 h-14 rounded-xl flex items-center justify-center text-sm font-bold"
                    style={{ background: "rgba(100,112,243,0.15)", color: "#8195f8" }}>
                    {selected.logo}
                  </div>
                  <div className="flex-1">
                    <h2 className="text-lg font-bold text-white">{selected.role}</h2>
                    <div className="text-sm text-slate-400">{selected.company}</div>
                    <div className="flex items-center gap-2 mt-1.5">
                      <span className="badge badge-gray text-[10px]">{selected.salary}</span>
                      <span className={`badge text-[10px] ${cfg.badge}`}>{cfg.label}</span>
                    </div>
                  </div>
                </div>

                {/* Progress Pipeline */}
                {isActive && (
                  <div className="mb-6">
                    <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">Application Pipeline</div>
                    <div className="flex items-center gap-0">
                      {STEPS.map((step, i) => {
                        const done = i < cfg.step;
                        const current = i === cfg.step - 1;
                        return (
                          <div key={step} className="flex items-center flex-1">
                            <div className="flex flex-col items-center flex-shrink-0">
                              <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                                done ? "bg-teal-500 text-white" : current ? "bg-indigo-500 text-white ring-2 ring-indigo-500/30" : "bg-white/8 text-slate-600"
                              }`}>
                                {done && !current ? "✓" : i + 1}
                              </div>
                              <div className={`text-[9px] mt-1 text-center ${done || current ? "text-slate-300" : "text-slate-600"}`}>{step}</div>
                            </div>
                            {i < STEPS.length - 1 && (
                              <div className={`h-0.5 flex-1 mx-1 mb-4 transition-all ${done ? "bg-teal-500" : "bg-white/8"}`} />
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {!isActive && (
                  <div className={`mb-6 p-3 rounded-xl border ${selected.status === "REJECTED" ? "border-red-500/20 bg-red-500/5" : "border-slate-500/20 bg-slate-500/5"}`}>
                    <div className={`text-sm font-medium ${selected.status === "REJECTED" ? "text-red-400" : "text-slate-400"}`}>
                      {selected.status === "REJECTED" ? "❌ Application Not Selected" : "↩ Application Withdrawn"}
                    </div>
                    <div className="text-xs text-slate-500 mt-1">
                      {selected.status === "REJECTED" ? "The employer reviewed your profile but selected other candidates." : "You withdrew this application."}
                    </div>
                  </div>
                )}

                {/* Info */}
                <div className="grid grid-cols-2 gap-3 mb-5">
                  {[
                    { label: "Applied On", value: selected.applied },
                    { label: "Salary Range", value: selected.salary },
                    { label: "HR Contact", value: selected.contact },
                    { label: "Application ID", value: selected.id.toUpperCase() },
                  ].map(f => (
                    <div key={f.label} className="p-3 rounded-lg bg-white/2 border border-white/5">
                      <div className="text-[10px] text-slate-500 uppercase">{f.label}</div>
                      <div className="text-sm text-white font-medium mt-0.5">{f.value}</div>
                    </div>
                  ))}
                </div>

                {/* Actions */}
                {selected.status === "INTERVIEW" && (
                  <div className="flex gap-3">
                    <button className="btn btn-primary flex-1">
                      <MessageSquare className="w-4 h-4" /> Contact HR
                    </button>
                    <button className="btn btn-secondary">
                      View Job
                    </button>
                  </div>
                )}
              </>
            );
          })()}
        </div>
      </div>
    </div>
  );
}
