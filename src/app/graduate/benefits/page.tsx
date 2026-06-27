"use client";

import { useState } from "react";
import { Landmark, CreditCard, ShieldCheck, AlertCircle, Edit2, Upload, FileText, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";

const PAYMENT_HISTORY = [
  { id: "TXN-06", month: "June 2024", amount: 3000, date: "02 Jun 2024", status: "CREDITED", ref: "PFMS8923412" },
  { id: "TXN-05", month: "May 2024", amount: 3000, date: "03 May 2024", status: "CREDITED", ref: "PFMS7823491" },
  { id: "TXN-04", month: "April 2024", amount: 3000, date: "04 Apr 2024", status: "CREDITED", ref: "PFMS6721384" },
];

export default function GraduateBenefitsPage() {
  const [editingBank, setEditingBank] = useState(false);
  const [bankInfo, setBankInfo] = useState({
    name: "State Bank of India",
    account: "XXXX-XXXX-4567",
    ifsc: "SBIN0001234",
    branch: "Madhapur, Hyderabad"
  });

  const handleSaveBank = () => {
    toast.success("Bank details updated securely. Verification pending via PFMS.");
    setEditingBank(false);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-navy">Income Support Benefits</h1>
          <p className="text-sm text-slate-500">Manage your monthly allowance and bank details</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="card p-5 border-l-4 border-l-green bg-green-bg">
          <div className="text-xs font-bold text-green uppercase tracking-wider mb-1">Status</div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-green" />
            <span className="text-lg font-bold text-navy">Eligible & Active</span>
          </div>
          <p className="text-xs text-slate-600 mt-2">You are currently receiving the SGS allowance.</p>
        </div>
        
        <div className="card p-5 border-l-4 border-l-saffron">
          <div className="text-xs font-bold text-saffron uppercase tracking-wider mb-1">Total Received</div>
          <div className="text-2xl font-bold text-navy" style={{ fontFamily: "'Teko', sans-serif" }}>₹9,000</div>
          <p className="text-xs text-slate-500 mt-1">Across 3 successful disbursements</p>
        </div>

        <div className="card p-5 border-l-4 border-l-navy">
          <div className="text-xs font-bold text-navy uppercase tracking-wider mb-1">Next Payment</div>
          <div className="text-xl font-bold text-navy">02 July 2024</div>
          <p className="text-xs text-slate-500 mt-1">Estimated direct bank transfer</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Bank Details */}
        <div className="card">
          <div className="p-4 border-b border-border flex justify-between items-center bg-surface-50">
            <h2 className="font-bold text-navy text-sm flex items-center gap-2">
              <Landmark className="w-4 h-4 text-green" /> Bank Account Details
            </h2>
            {!editingBank && (
              <button className="text-xs font-semibold text-navy flex items-center gap-1 hover:text-saffron" onClick={() => setEditingBank(true)}>
                <Edit2 className="w-3 h-3" /> Edit
              </button>
            )}
          </div>
          
          <div className="p-5 space-y-4">
            <div className="bg-blue-50 border border-blue-100 rounded p-3 flex gap-3 text-sm text-navy mb-4">
              <ShieldCheck className="w-5 h-5 text-blue-600 flex-shrink-0" />
              <div>Payments are securely routed via PFMS. Name on bank account must match your Aadhaar exact name.</div>
            </div>

            {editingBank ? (
              <div className="space-y-4">
                <div className="input-group">
                  <label className="input-label">Bank Name</label>
                  <input className="input" value={bankInfo.name} onChange={e => setBankInfo({...bankInfo, name: e.target.value})} />
                </div>
                <div className="input-group">
                  <label className="input-label">Account Number</label>
                  <input className="input" type="password" value="1234567894567" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="input-group">
                    <label className="input-label">IFSC Code</label>
                    <input className="input" value={bankInfo.ifsc} onChange={e => setBankInfo({...bankInfo, ifsc: e.target.value})} />
                  </div>
                  <div className="input-group">
                    <label className="input-label">Branch</label>
                    <input className="input" value={bankInfo.branch} onChange={e => setBankInfo({...bankInfo, branch: e.target.value})} />
                  </div>
                </div>
                <div className="pt-2 flex gap-3">
                  <button className="btn btn-primary w-full" onClick={handleSaveBank}>Save & Verify</button>
                  <button className="btn btn-ghost w-full" onClick={() => setEditingBank(false)}>Cancel</button>
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                <div className="flex justify-between border-b border-border pb-2">
                  <span className="text-sm text-slate-500">Bank Name</span>
                  <span className="text-sm font-semibold text-navy">{bankInfo.name}</span>
                </div>
                <div className="flex justify-between border-b border-border pb-2">
                  <span className="text-sm text-slate-500">Account Number</span>
                  <span className="text-sm font-semibold text-navy">{bankInfo.account}</span>
                </div>
                <div className="flex justify-between border-b border-border pb-2">
                  <span className="text-sm text-slate-500">IFSC Code</span>
                  <span className="text-sm font-semibold text-navy">{bankInfo.ifsc}</span>
                </div>
                <div className="flex justify-between pb-1">
                  <span className="text-sm text-slate-500">PFMS Status</span>
                  <span className="badge badge-green">Verified</span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Payment History */}
        <div className="card">
          <div className="p-4 border-b border-border bg-surface-50">
            <h2 className="font-bold text-navy text-sm flex items-center gap-2">
              <FileText className="w-4 h-4 text-saffron" /> Disbursement History
            </h2>
          </div>
          <div className="p-0">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Month</th>
                  <th>Amount</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {PAYMENT_HISTORY.map(p => (
                  <tr key={p.id}>
                    <td>
                      <div className="font-semibold text-navy text-sm">{p.month}</div>
                      <div className="text-[10px] text-slate-500">{p.date}</div>
                    </td>
                    <td className="font-bold text-green">₹{p.amount}</td>
                    <td>
                      <span className="badge badge-green text-[9px] mb-1">{p.status}</span>
                      <div className="text-[9px] text-slate-500 font-mono">Ref: {p.ref}</div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
