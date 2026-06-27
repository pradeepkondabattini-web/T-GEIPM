"use client";

import { useState } from "react";
import { Shield, Upload, FileText, CheckCircle2, AlertTriangle, Clock, ChevronRight } from "lucide-react";
import { toast } from "sonner";

const CLAIMS_HISTORY = [
  { id: "CLM-001", type: "Income Protection", amount: 9000, date: "15 May 2024", status: "APPROVED", reason: "Retrenchment" },
  { id: "CLM-002", type: "Health Emergency", amount: 25000, date: "10 Feb 2024", status: "REJECTED", reason: "Out of network hospital" },
];

export default function GraduateInsurancePage() {
  const [showForm, setShowForm] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setShowForm(false);
      toast.success("Insurance claim submitted successfully. Reference: CLM-003");
    }, 2000);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-navy flex items-center gap-2">
            <Shield className="w-6 h-6 text-saffron" /> Insurance & Claims
          </h1>
          <p className="text-sm text-slate-500">Manage your T-GEIP backed insurance policies and claims</p>
        </div>
        {!showForm && (
          <button className="btn btn-primary" onClick={() => setShowForm(true)}>
            File New Claim
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="card p-5 border-l-4 border-l-green bg-green-bg">
          <div className="text-xs font-bold text-green uppercase tracking-wider mb-1">Active Policy</div>
          <div className="text-lg font-bold text-navy">T-GEIP Group Income Protection</div>
          <div className="text-xs text-slate-600 mt-1">Policy No: TGP-984210</div>
          <div className="mt-4 flex gap-4 text-sm border-t border-green-muted pt-3">
            <div><span className="block text-[10px] text-slate-500 uppercase">Coverage</span><span className="font-semibold text-navy">₹3,000 / month</span></div>
            <div><span className="block text-[10px] text-slate-500 uppercase">Provider</span><span className="font-semibold text-navy">National Insurance Co.</span></div>
          </div>
        </div>

        <div className="card p-5 border-l-4 border-l-navy bg-surface-50">
           <div className="text-xs font-bold text-navy uppercase tracking-wider mb-1">Health Cover Add-on</div>
          <div className="text-lg font-bold text-navy">Aarogyasri Extended Cover</div>
          <div className="text-xs text-slate-600 mt-1">Policy No: AAR-321456</div>
          <div className="mt-4 flex gap-4 text-sm border-t border-border pt-3">
            <div><span className="block text-[10px] text-slate-500 uppercase">Coverage</span><span className="font-semibold text-navy">₹2,00,000 Limit</span></div>
            <div><span className="block text-[10px] text-slate-500 uppercase">Status</span><span className="font-semibold text-green">Active</span></div>
          </div>
        </div>
      </div>

      {showForm ? (
        <div className="card animate-slide-up">
          <div className="p-4 border-b border-border bg-surface-50">
            <h2 className="font-bold text-navy text-sm">File a New Claim</h2>
          </div>
          <form className="p-5 space-y-4" onSubmit={handleSubmit}>
            <div className="bg-blue-50 border border-blue-100 p-3 rounded text-xs text-navy flex gap-3">
               <AlertTriangle className="w-5 h-5 text-blue-600 flex-shrink-0" />
               <div>False claims are punishable under law. Please ensure all documents uploaded are authentic and verifiable.</div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="input-group">
                <label className="input-label">Claim Type</label>
                <select className="input text-sm" required>
                  <option value="">Select Claim Type...</option>
                  <option value="income">Income Protection (Retrenchment)</option>
                  <option value="health">Health / Medical Emergency</option>
                  <option value="disability">Accident / Disability</option>
                </select>
              </div>
              <div className="input-group">
                <label className="input-label">Incident Date</label>
                <input type="date" className="input text-sm" required />
              </div>
            </div>

            <div className="input-group">
              <label className="input-label">Claim Amount (₹)</label>
              <input type="number" className="input text-sm" placeholder="e.g. 5000" required />
            </div>

            <div className="input-group">
              <label className="input-label">Reason / Description</label>
              <textarea className="input text-sm min-h-[80px]" placeholder="Briefly describe the incident..." required></textarea>
            </div>

            <div className="input-group">
              <label className="input-label">Supporting Documents</label>
              <div className="border-2 border-dashed border-border rounded-lg p-6 text-center bg-surface-50 cursor-pointer hover:bg-surface-100 transition">
                <Upload className="w-8 h-8 text-slate-400 mx-auto mb-2" />
                <div className="text-sm font-semibold text-navy">Click to upload or drag and drop</div>
                <div className="text-[10px] text-slate-500 mt-1">PDF, JPG or PNG (Max 5MB per file)</div>
              </div>
            </div>

            <div className="flex gap-3 pt-4 border-t border-border">
              <button type="submit" className="btn btn-primary" disabled={submitting}>
                {submitting ? "Submitting..." : "Submit Claim"}
              </button>
              <button type="button" className="btn btn-ghost" onClick={() => setShowForm(false)} disabled={submitting}>
                Cancel
              </button>
            </div>
          </form>
        </div>
      ) : (
        <div className="card">
          <div className="p-4 border-b border-border bg-surface-50">
            <h2 className="font-bold text-navy text-sm">Past Claims History</h2>
          </div>
          <table className="data-table">
            <thead>
              <tr>
                <th>Claim ID</th>
                <th>Type</th>
                <th>Date</th>
                <th>Amount</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {CLAIMS_HISTORY.map(c => (
                <tr key={c.id}>
                  <td className="font-semibold text-navy">{c.id}</td>
                  <td>
                    <div className="text-sm font-medium">{c.type}</div>
                    <div className="text-[10px] text-slate-500 truncate max-w-[200px]">{c.reason}</div>
                  </td>
                  <td>{c.date}</td>
                  <td className="font-semibold">₹{c.amount.toLocaleString()}</td>
                  <td>
                    {c.status === "APPROVED" ? (
                      <span className="badge badge-green"><CheckCircle2 className="w-3 h-3" /> Approved</span>
                    ) : (
                      <span className="badge badge-red"><XCircle className="w-3 h-3" /> Rejected</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

// Keep the XCircle icon component defined below since lucide-react might not have it imported if I forgot
import { XCircle } from "lucide-react";
