"use client";

import { useState } from "react";
import { CreditCard, UploadCloud, CheckCircle2, AlertTriangle, RefreshCw, Filter, Search, FileText, ChevronRight, XCircle, Landmark, Banknote } from "lucide-react";
import { toast } from "sonner";

const BATCH_HISTORY = [
  { id: "PFMS-B-2406", month: "June 2024", total_amount: 294630000, recipients: 98210, success_rate: 98.4, status: "COMPLETED", date: "02 Jun 2024" },
  { id: "PFMS-B-2405", month: "May 2024", total_amount: 285420000, recipients: 95140, success_rate: 99.1, status: "COMPLETED", date: "02 May 2024" },
  { id: "PFMS-B-2404", month: "April 2024", total_amount: 278100000, recipients: 92700, success_rate: 99.5, status: "COMPLETED", date: "03 Apr 2024" },
];

const FAILED_PAYMENTS = [
  { id: "PAY-001", graduate: "Ramesh Singh", tcid: "TG24789012", bank: "SBI", ifsc: "SBIN0001234", amount: 3000, reason: "INVALID_ACCOUNT", attempts: 1, last_attempt: "02 Jun 2024" },
  { id: "PAY-002", graduate: "Priya Sharma", tcid: "TG24123456", bank: "HDFC", ifsc: "HDFC0005678", amount: 3000, reason: "ACCOUNT_DORMANT", attempts: 2, last_attempt: "03 Jun 2024" },
  { id: "PAY-003", graduate: "Suresh Babu", tcid: "TG24234567", bank: "Union Bank", ifsc: "UBIN0534567", amount: 3000, reason: "IFSC_MISMATCH", attempts: 1, last_attempt: "02 Jun 2024" },
];

export default function AdminBenefitsPage() {
  const [tab, setTab] = useState<"disbursement" | "failures">("disbursement");
  const [processing, setProcessing] = useState(false);
  const [retryId, setRetryId] = useState<string | null>(null);

  const handleRunBatch = () => {
    setProcessing(true);
    toast.info("Initiating PFMS batch transfer...");
    setTimeout(() => {
      setProcessing(false);
      toast.success("Batch PFMS-B-2407 initiated for July 2024.");
    }, 3000);
  };

  const handleRetry = (id: string) => {
    setRetryId(id);
    setTimeout(() => {
      setRetryId(null);
      toast.success(`Payment ${id} retried successfully.`);
    }, 1500);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-navy flex items-center gap-2">
            <Landmark className="w-6 h-6 text-green" /> Benefits & PFMS Integration
          </h1>
          <p className="text-sm text-slate-500">Manage monthly income support disbursements and failures</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="text-right">
            <div className="text-xs text-slate-500 uppercase tracking-wider font-semibold">Treasury Balance</div>
            <div className="text-xl font-bold text-green">₹1,450 Cr</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Active Beneficiaries", value: "98,210", color: "var(--color-navy)" },
          { label: "Disbursed (YTD)", value: "₹298 Cr", color: "var(--color-green)" },
          { label: "Pending Failures", value: "1,570", color: "#e65100" },
          { label: "Avg Processing Time", value: "1.2 Days", color: "#1565c0" },
        ].map((s, i) => (
          <div key={i} className="card p-4 border-l-4" style={{ borderLeftColor: s.color }}>
            <div className="text-2xl font-bold" style={{ color: s.color, fontFamily: "'Teko', sans-serif" }}>{s.value}</div>
            <div className="text-xs font-semibold text-slate-600 mt-1 uppercase tracking-widest">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="tab-list">
        <button className={`tab-item ${tab === "disbursement" ? "active" : ""}`} onClick={() => setTab("disbursement")}>
          Monthly Disbursement
        </button>
        <button className={`tab-item ${tab === "failures" ? "active" : ""}`} onClick={() => setTab("failures")}>
          Payment Failures ({FAILED_PAYMENTS.length})
        </button>
      </div>

      {tab === "disbursement" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          <div className="lg:col-span-1 space-y-4">
            <div className="card p-5 bg-navy text-white">
              <h2 className="font-bold text-lg mb-2">Run PFMS Batch</h2>
              <p className="text-sm text-white/80 mb-6">Initiate the monthly direct benefit transfer (DBT) to all eligible graduates for the current month.</p>
              
              <div className="space-y-3 mb-6 bg-white/10 p-4 rounded text-sm">
                <div className="flex justify-between"><span>Month:</span> <span className="font-semibold">July 2024</span></div>
                <div className="flex justify-between"><span>Eligible Count:</span> <span className="font-semibold">1,02,450</span></div>
                <div className="flex justify-between border-t border-white/20 pt-2 mt-2"><span>Est. Amount:</span> <span className="font-semibold">₹30.73 Cr</span></div>
              </div>

              <button 
                className="btn btn-saffron w-full" 
                onClick={handleRunBatch} 
                disabled={processing}
              >
                {processing ? <RefreshCw className="w-4 h-4 animate-spin" /> : <UploadCloud className="w-4 h-4" />} 
                {processing ? "Sending to PFMS..." : "Generate & Push Batch"}
              </button>
            </div>
          </div>
          
          <div className="lg:col-span-2 card">
            <div className="p-4 border-b border-border bg-surface-50 flex items-center justify-between">
              <h2 className="font-bold text-navy text-sm">Batch Transfer History</h2>
              <button className="btn btn-ghost btn-sm"><Filter className="w-4 h-4" /> Filter</button>
            </div>
            <table className="data-table">
              <thead>
                <tr>
                  <th>Batch ID</th>
                  <th>Month</th>
                  <th>Amount</th>
                  <th>Recipients</th>
                  <th>Success</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {BATCH_HISTORY.map(b => (
                  <tr key={b.id}>
                    <td className="font-semibold text-navy">{b.id}</td>
                    <td>{b.month}</td>
                    <td className="font-medium text-green">₹{(b.total_amount/10000000).toFixed(2)} Cr</td>
                    <td>{b.recipients.toLocaleString()}</td>
                    <td>
                      <div className="flex items-center gap-2">
                        <span>{b.success_rate}%</span>
                        <div className="w-16 h-1.5 bg-slate-200 rounded-full overflow-hidden">
                          <div className="h-full bg-green" style={{ width: `${b.success_rate}%` }} />
                        </div>
                      </div>
                    </td>
                    <td><span className="badge badge-green"><CheckCircle2 className="w-3 h-3" /> {b.status}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === "failures" && (
        <div className="card">
          <div className="p-4 border-b border-border flex items-center justify-between bg-surface-50">
            <h2 className="font-bold text-navy text-sm">Action Required: Failed Payments</h2>
            <div className="relative">
              <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input className="input input-sm pl-8 w-64" placeholder="Search by TCID or Name..." />
            </div>
          </div>
          <table className="data-table">
            <thead>
              <tr>
                <th>Graduate Details</th>
                <th>Bank Info</th>
                <th>Failure Reason</th>
                <th>Attempts</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {FAILED_PAYMENTS.map(f => (
                <tr key={f.id}>
                  <td>
                    <div className="font-semibold text-navy text-sm">{f.graduate}</div>
                    <div className="text-[10px] text-slate-500">{f.tcid}</div>
                  </td>
                  <td>
                    <div className="text-sm font-medium">{f.bank}</div>
                    <div className="text-[10px] text-slate-500">{f.ifsc}</div>
                  </td>
                  <td>
                    <span className="badge badge-red mb-1"><AlertTriangle className="w-3 h-3" /> {f.reason}</span>
                    <div className="text-[10px] text-slate-500">Failed on {f.last_attempt}</div>
                  </td>
                  <td className="text-center font-semibold text-saffron">{f.attempts}</td>
                  <td>
                    <div className="flex gap-2">
                      <button 
                        className="btn btn-outline btn-sm"
                        onClick={() => handleRetry(f.id)}
                        disabled={retryId === f.id}
                      >
                        {retryId === f.id ? <RefreshCw className="w-3 h-3 animate-spin" /> : "Retry"}
                      </button>
                      <button className="btn btn-ghost btn-sm text-red-600 hover:text-red-700">
                        Suspend
                      </button>
                    </div>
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
