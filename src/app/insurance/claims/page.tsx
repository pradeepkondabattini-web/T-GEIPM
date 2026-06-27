"use client";

import { useState } from "react";
import { Search, Filter, AlertTriangle, CheckCircle2, XCircle, FileText, ChevronRight } from "lucide-react";
import { toast } from "sonner";

const CLAIMS = [
  { id: "CLM-901", applicant: "Priya Sharma", tcid: "TG24123456", type: "Income Protection", amount: 3000, date: "14 Jun 2024", status: "PENDING_REVIEW", risk: "LOW" },
  { id: "CLM-902", applicant: "Suresh Babu", tcid: "TG24234567", type: "Health Emergency", amount: 45000, date: "13 Jun 2024", status: "PENDING_REVIEW", risk: "HIGH" },
  { id: "CLM-903", applicant: "Anitha Reddy", tcid: "TG24345678", type: "Income Protection", amount: 3000, date: "12 Jun 2024", status: "APPROVED", risk: "LOW" },
  { id: "CLM-904", applicant: "Kiran Kumar", tcid: "TG24456789", type: "Accident/Disability", amount: 150000, date: "10 Jun 2024", status: "UNDER_INVESTIGATION", risk: "HIGH" },
];

export default function ClaimsReviewPage() {
  const [selected, setSelected] = useState(CLAIMS[0]);

  const handleAction = (action: string) => {
    toast.success(`Claim ${selected.id} ${action}.`);
  };

  return (
    <div className="max-w-7xl mx-auto space-y-5">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold text-navy flex items-center gap-2">
          <FileText className="w-5 h-5 text-saffron" /> Claim Review Workflow
        </h1>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
        <div className="xl:col-span-1 space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input className="input pl-9" placeholder="Search Claim ID or Name..." />
          </div>
          
          <div className="space-y-2 max-h-[600px] overflow-y-auto">
            {CLAIMS.map(c => (
              <div 
                key={c.id} 
                className={`card p-4 cursor-pointer transition ${selected.id === c.id ? "border-navy ring-1 ring-navy shadow-sm bg-blue-50/50" : ""}`}
                onClick={() => setSelected(c)}
              >
                <div className="flex justify-between items-start mb-2">
                  <span className="font-bold text-sm text-navy">{c.id}</span>
                  {c.risk === "HIGH" && <span className="badge badge-red text-[8px]"><AlertTriangle className="w-3 h-3" /> High Risk</span>}
                </div>
                <div className="text-sm font-semibold text-slate-800">{c.applicant}</div>
                <div className="text-xs text-slate-500 mb-2">{c.type}</div>
                <div className="flex justify-between items-center mt-2 border-t border-border pt-2">
                  <span className="font-semibold text-green">₹{c.amount.toLocaleString()}</span>
                  <span className="text-[10px] text-slate-400">{c.date}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="xl:col-span-2">
          <div className="card p-6 sticky top-20">
            <div className="flex justify-between items-start border-b border-border pb-4 mb-4">
              <div>
                <div className="text-xs font-bold text-slate-400 uppercase tracking-widest">{selected.id}</div>
                <h2 className="text-2xl font-bold text-navy mt-1">{selected.applicant}</h2>
                <div className="text-sm text-slate-500 mt-1">TCID: {selected.tcid}</div>
              </div>
              <div className="text-right">
                <div className="text-3xl font-bold text-green" style={{ fontFamily: "'Teko', sans-serif" }}>₹{selected.amount.toLocaleString()}</div>
                <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mt-1">{selected.type}</div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-6">
               <div className="p-4 bg-surface-50 border border-border rounded">
                 <div className="text-xs font-semibold text-slate-500 uppercase">Policy Details</div>
                 <div className="text-sm font-bold text-navy mt-1">T-GEIP Group Cover</div>
                 <div className="text-xs text-green mt-1">Status: Active</div>
               </div>
               <div className="p-4 bg-surface-50 border border-border rounded">
                 <div className="text-xs font-semibold text-slate-500 uppercase">AI Fraud Check</div>
                 <div className={`text-sm font-bold mt-1 ${selected.risk === 'HIGH' ? 'text-red-600' : 'text-green'}`}>
                   Risk Level: {selected.risk}
                 </div>
                 <div className="text-xs text-slate-500 mt-1">Verified against Aadhaar & EPFO</div>
               </div>
            </div>

            <div className="mb-6">
              <h3 className="text-sm font-bold text-navy mb-3">Supporting Documents</h3>
              <div className="flex gap-3">
                <div className="border border-border rounded p-3 flex items-center gap-3 bg-surface-50 cursor-pointer hover:bg-surface-100 w-64">
                  <div className="w-10 h-10 bg-red-100 text-red-600 rounded flex items-center justify-center font-bold text-xs">PDF</div>
                  <div>
                    <div className="text-sm font-semibold text-navy">Medical_Report.pdf</div>
                    <div className="text-[10px] text-slate-500">2.4 MB</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="border-t border-border pt-4">
              <h3 className="text-sm font-bold text-navy mb-3">Review Action</h3>
              <div className="flex gap-3">
                <button className="btn btn-primary" onClick={() => handleAction("approved")}>
                  <CheckCircle2 className="w-4 h-4" /> Approve Claim
                </button>
                <button className="btn btn-danger" onClick={() => handleAction("rejected")}>
                  <XCircle className="w-4 h-4" /> Reject
                </button>
                <button className="btn btn-outline text-saffron border-saffron hover:bg-saffron hover:text-white" onClick={() => handleAction("sent for investigation")}>
                  <AlertTriangle className="w-4 h-4" /> Flag for Investigation
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
