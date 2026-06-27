"use client";

import { useState } from "react";
import { AlertTriangle, Search, CheckCircle2, XCircle, Shield, ChevronRight, Filter, AlertOctagon, Activity, FileText } from "lucide-react";
import { toast } from "sonner";

const FRAUD_CASES = [
  { id: "FC001", graduate: "Priya Sharma", tcid: "TG24123456", district: "Hyderabad", score: 96, type: "DUPLICATE_IDENTITY", status: "OPEN", date: "13 Jun 2024", rules: ["FR001"], amount_at_risk: 36000 },
  { id: "FC002", graduate: "Suresh Babu", tcid: "TG24234567", district: "Karimnagar", score: 90, type: "FAKE_EMPLOYMENT", status: "OPEN", date: "12 Jun 2024", rules: ["FR003"], amount_at_risk: 54000 },
  { id: "FC003", graduate: "Anitha Reddy", tcid: "TG24345678", district: "Warangal", score: 88, type: "MULTIPLE_ENROLLMENT", status: "UNDER_INVESTIGATION", date: "11 Jun 2024", rules: ["FR002"], amount_at_risk: 48000 },
  { id: "FC004", graduate: "Kiran Kumar", tcid: "TG24456789", district: "Nalgonda", score: 80, type: "BENEFIT_FRAUD", status: "UNDER_INVESTIGATION", date: "10 Jun 2024", rules: ["FR003", "FR006"], amount_at_risk: 72000 },
  { id: "FC005", graduate: "Venkat Rao", tcid: "TG24567890", district: "Mahbubnagar", score: 72, type: "DOCUMENT_FORGERY", status: "UNDER_INVESTIGATION", date: "09 Jun 2024", rules: ["FR010", "FR008"], amount_at_risk: 36000 },
  { id: "FC006", graduate: "Divya Nair", tcid: "TG24678901", district: "Nizamabad", score: 60, type: "FAKE_INSTITUTION", status: "RESOLVED", date: "05 Jun 2024", rules: ["FR004"], amount_at_risk: 0 },
  { id: "FC007", graduate: "Ramesh Singh", tcid: "TG24789012", district: "Adilabad", score: 45, type: "BENEFIT_FRAUD", status: "DISMISSED", date: "01 Jun 2024", rules: ["FR006"], amount_at_risk: 0 },
];

const FRAUD_TYPES: Record<string, string> = {
  DUPLICATE_IDENTITY: "Duplicate Identity",
  FAKE_EMPLOYMENT: "Fake Employment Record",
  MULTIPLE_ENROLLMENT: "Multiple Enrollment",
  BENEFIT_FRAUD: "Benefit Fraud",
  DOCUMENT_FORGERY: "Document Forgery",
  FAKE_INSTITUTION: "Fake Institution",
};

const STATUS_CFG: Record<string, { badge: string; label: string }> = {
  OPEN: { badge: "badge-red", label: "Open" },
  UNDER_INVESTIGATION: { badge: "badge-orange", label: "Investigating" },
  RESOLVED: { badge: "badge-green", label: "Resolved" },
  DISMISSED: { badge: "badge-gray", label: "Dismissed" },
};

const SEVERITY_COLOR = (score: number) => score >= 85 ? "#d32f2f" : score >= 70 ? "#f57c00" : score >= 50 ? "#fbc02d" : "#78909c";

export default function FraudPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [selected, setSelected] = useState(FRAUD_CASES[0]);
  const [runningCheck, setRunningCheck] = useState(false);

  const filtered = FRAUD_CASES.filter(fc =>
    (fc.graduate.toLowerCase().includes(search.toLowerCase()) || fc.tcid.includes(search)) &&
    (statusFilter === "ALL" || fc.status === statusFilter)
  );

  const totalAtRisk = FRAUD_CASES.filter(fc => ["OPEN", "UNDER_INVESTIGATION"].includes(fc.status))
    .reduce((sum, fc) => sum + fc.amount_at_risk, 0);

  const handleAction = (action: string) => {
    toast.success(`${action} applied to case ${selected.id}`);
  };

  const runAadhaarCheck = async () => {
    setRunningCheck(true);
    toast.info("Connecting to EPFO & ESIC endpoints...");
    
    try {
      const res = await fetch("/api/fraud", {
        method: "POST",
        body: JSON.stringify({ action: "CROSS_CHECK_AADHAAR", tcid: selected.tcid })
      });
      const data = await res.json();
      
      if (data.findings.epfo_record_found) {
        toast.error("EPFO record found! Active employment detected.");
      } else {
        toast.success("Cross-check clear. No active employment found.");
      }
    } catch (e) {
      toast.error("Failed to connect to verification endpoints.");
    } finally {
      setRunningCheck(false);
    }
  };

  return (
    <div className="space-y-5 max-w-7xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-navy flex items-center gap-2">
            <AlertOctagon className="w-6 h-6 text-saffron" /> Fraud Investigation Workflow
          </h1>
          <p className="text-sm text-slate-500">Real-time fraud detection and case assignment</p>
        </div>
        <div className="text-right">
          <div className="text-xs text-slate-500 uppercase font-semibold">Funds at Risk</div>
          <div className="text-xl font-bold text-red-600">₹{totalAtRisk.toLocaleString()}</div>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Open Cases", value: FRAUD_CASES.filter(f => f.status === "OPEN").length, color: "var(--color-navy)" },
          { label: "Investigating", value: FRAUD_CASES.filter(f => f.status === "UNDER_INVESTIGATION").length, color: "#f57c00" },
          { label: "Resolved (June)", value: FRAUD_CASES.filter(f => f.status === "RESOLVED").length, color: "var(--color-green)" },
          { label: "Total Cases (2024)", value: "1,247", color: "#1976d2" },
        ].map((s, i) => (
          <div key={i} className="card p-4 border-l-4" style={{ borderLeftColor: s.color }}>
            <div className="text-2xl font-bold" style={{ color: s.color, fontFamily: "'Teko', sans-serif" }}>{s.value}</div>
            <div className="text-xs font-semibold text-slate-600 mt-1 uppercase">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-5 gap-5">
        <div className="xl:col-span-2 space-y-4">
          <div className="flex gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input className="input pl-9 text-sm" placeholder="Search name or TCID..." value={search} onChange={e => setSearch(e.target.value)} />
            </div>
            <select className="input w-40 text-sm" value={statusFilter} onChange={e => setStatusFilter(e.target.value)}>
              <option value="ALL">All Status</option>
              <option value="OPEN">Open</option>
              <option value="UNDER_INVESTIGATION">Investigating</option>
              <option value="RESOLVED">Resolved</option>
              <option value="DISMISSED">Dismissed</option>
            </select>
          </div>

          <div className="space-y-2 max-h-[600px] overflow-y-auto">
            {filtered.map(fc => (
              <div key={fc.id}
                className={`card p-4 cursor-pointer transition-all ${selected.id === fc.id ? "border-navy ring-1 ring-navy shadow-sm bg-blue-50/50" : "hover:border-slate-300"}`}
                onClick={() => setSelected(fc)}>
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                      style={{ background: `${SEVERITY_COLOR(fc.score)}15` }}>
                      <AlertTriangle className="w-4 h-4" style={{ color: SEVERITY_COLOR(fc.score) }} />
                    </div>
                    <div>
                      <div className="font-semibold text-sm text-navy">{fc.graduate}</div>
                      <div className="text-[11px] text-slate-500">{fc.tcid} · {fc.district}</div>
                      <div className="text-[11px] font-medium mt-0.5" style={{ color: SEVERITY_COLOR(fc.score) }}>{FRAUD_TYPES[fc.type]}</div>
                    </div>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <div className="text-lg font-bold" style={{ color: SEVERITY_COLOR(fc.score), fontFamily: "'Teko', sans-serif" }}>{fc.score}</div>
                    <span className={`badge text-[9px] mt-1 ${STATUS_CFG[fc.status].badge}`}>{STATUS_CFG[fc.status].label}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Case Detail & Workflow */}
        <div className="xl:col-span-3">
          <div className="card p-0 sticky top-20 overflow-hidden">
            <div className="p-5 border-b border-border bg-surface-50 flex items-start justify-between">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">{selected.id}</span>
                  <span className={`badge ${STATUS_CFG[selected.status].badge}`}>{STATUS_CFG[selected.status].label}</span>
                </div>
                <h2 className="text-xl font-bold text-navy">{selected.graduate}</h2>
                <div className="text-sm text-slate-600 mt-1">TCID: {selected.tcid} · {selected.district}</div>
              </div>
              <div className="text-center p-3 rounded border bg-white shadow-sm" style={{ borderColor: `${SEVERITY_COLOR(selected.score)}40` }}>
                <div className="text-3xl font-bold" style={{ color: SEVERITY_COLOR(selected.score), fontFamily: "'Teko', sans-serif" }}>{selected.score}</div>
                <div className="text-[10px] text-slate-500 uppercase font-semibold">Risk Score</div>
              </div>
            </div>

            <div className="p-5">
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="p-3 bg-white border border-border rounded shadow-sm">
                  <div className="text-[10px] text-slate-500 uppercase font-semibold">Fraud Type Detected</div>
                  <div className="text-sm font-bold text-navy mt-1">{FRAUD_TYPES[selected.type]}</div>
                </div>
                <div className="p-3 bg-white border border-border rounded shadow-sm">
                  <div className="text-[10px] text-slate-500 uppercase font-semibold">Estimated Amount at Risk</div>
                  <div className="text-sm font-bold text-red-600 mt-1">
                    {selected.amount_at_risk > 0 ? `₹${selected.amount_at_risk.toLocaleString()}` : "₹0 (Resolved)"}
                  </div>
                </div>
              </div>

              <h3 className="text-sm font-bold text-navy mb-3">Triggered AI Rules</h3>
              <div className="space-y-2 mb-6">
                {selected.rules.map(rule => (
                  <div key={rule} className="flex items-start gap-3 p-3 rounded border border-red-200 bg-red-50">
                    <Activity className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                    <div>
                      <div className="text-sm font-bold text-red-900">{rule} Rule Triggered</div>
                      <div className="text-xs text-red-700 mt-0.5">
                        {rule === "FR001" && "Duplicate Aadhaar hash detected in identity registry."}
                        {rule === "FR002" && "Multiple active benefit plans found for this Aadhaar."}
                        {rule === "FR003" && "System matched candidate profile with active EPFO contributions."}
                        {rule === "FR004" && "Institution selected is not present in UGC/AICTE approved registry."}
                        {rule === "FR006" && "Abnormal pattern in application submission detected (bot behavior)."}
                        {rule === "FR008" && "Profile data inconsistent with uploaded document OCR."}
                        {rule === "FR010" && "Document image fingerprint matches a previously rejected forgery."}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <h3 className="text-sm font-bold text-navy mb-3">Investigation Workflow</h3>
              
              <div className="bg-surface-50 border border-border rounded p-4 mb-6">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-bold text-slate-600 uppercase">Step 1: Automated Evidence Gathering</span>
                  <button className="btn btn-outline btn-sm text-xs bg-white" onClick={runAadhaarCheck} disabled={runningCheck}>
                    {runningCheck ? "Checking..." : "Run Aadhaar Cross-check"}
                  </button>
                </div>
                
                <div className="flex items-center justify-between border-t border-border pt-4">
                  <span className="text-xs font-bold text-slate-600 uppercase">Step 2: Assign Officer</span>
                  <select className="input input-sm w-48 text-xs bg-white">
                    <option>Unassigned</option>
                    <option>Officer K. Rao (Vigilance)</option>
                    <option>Officer M. Singh (Audit)</option>
                  </select>
                </div>
              </div>

              {selected.status !== "RESOLVED" && selected.status !== "DISMISSED" && (
                <div className="border-t border-border pt-5">
                  <h3 className="text-sm font-bold text-navy mb-3">Resolution Actions</h3>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    <button onClick={() => handleAction("Benefits Suspended")} className="btn btn-danger btn-sm text-xs py-2">
                      <Shield className="w-3.5 h-3.5" /> Freeze Account
                    </button>
                    <button onClick={() => handleAction("Escalated to Legal")} className="btn btn-saffron btn-sm text-xs py-2">
                      <AlertOctagon className="w-3.5 h-3.5" /> Escalate Legal
                    </button>
                    <button onClick={() => handleAction("Resolved (Fraud Confirmed)")} className="btn btn-secondary btn-sm text-xs py-2 bg-green-700">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Close: Fraud
                    </button>
                    <button onClick={() => handleAction("Dismissed (False Positive)")} className="btn btn-ghost border-slate-300 btn-sm text-xs py-2">
                      <XCircle className="w-3.5 h-3.5 text-slate-500" /> Dismiss Alert
                    </button>
                  </div>
                </div>
              )}

              {(selected.status === "RESOLVED" || selected.status === "DISMISSED") && (
                <div className="p-4 rounded border bg-slate-50 border-slate-200 mt-4">
                  <div className="flex items-center gap-2 text-navy font-bold text-sm">
                    <CheckCircle2 className="w-5 h-5 text-green" /> Case Closed
                  </div>
                  <p className="text-xs text-slate-500 mt-1">This investigation has been concluded. Final report has been logged to the immutable audit trail.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
