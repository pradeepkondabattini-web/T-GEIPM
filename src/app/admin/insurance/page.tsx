"use client";

import { useState } from "react";
import { Shield, Settings, Save, AlertTriangle } from "lucide-react";
import { toast } from "sonner";

export default function AdminInsurancePoliciesPage() {
  const [saving, setSaving] = useState(false);
  
  const handleSave = () => {
    setSaving(true);
    setTimeout(() => {
      setSaving(false);
      toast.success("Policy parameters updated successfully.");
    }, 1500);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold text-navy flex items-center gap-2">
          <Shield className="w-6 h-6 text-saffron" /> Master Policy Management
        </h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="card p-5 border-l-4 border-l-navy bg-navy text-white">
          <div className="text-xs font-bold uppercase tracking-wider mb-1 opacity-80">Total Premiums Paid</div>
          <div className="text-2xl font-bold" style={{ fontFamily: "'Teko', sans-serif" }}>₹12.4 Cr</div>
        </div>
        <div className="card p-5 border-l-4 border-l-green">
          <div className="text-xs font-bold text-green uppercase tracking-wider mb-1">Active Policies</div>
          <div className="text-2xl font-bold text-navy" style={{ fontFamily: "'Teko', sans-serif" }}>98,210</div>
        </div>
        <div className="card p-5 border-l-4 border-l-saffron">
          <div className="text-xs font-bold text-saffron uppercase tracking-wider mb-1">Claims Loss Ratio</div>
          <div className="text-2xl font-bold text-navy" style={{ fontFamily: "'Teko', sans-serif" }}>42.6%</div>
        </div>
      </div>

      <div className="card">
        <div className="p-4 border-b border-border bg-surface-50 flex items-center justify-between">
          <h2 className="font-bold text-navy text-sm">Income Protection Cover Configuration</h2>
          <span className="badge badge-green">Active</span>
        </div>
        <div className="p-5 space-y-5">
          <div className="bg-amber-50 border border-amber-200 p-3 rounded text-xs text-amber-800 flex gap-3 mb-4">
            <AlertTriangle className="w-5 h-5 flex-shrink-0" />
            <div>Changes to premium limits affect the state budget allocation immediately. Requires Secretary level approval.</div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-navy border-b border-border pb-2">Coverage Limits</h3>
              <div className="input-group">
                <label className="input-label">Monthly Benefit Amount (₹)</label>
                <input type="number" className="input" defaultValue={3000} />
              </div>
              <div className="input-group">
                <label className="input-label">Max Duration (Months)</label>
                <input type="number" className="input" defaultValue={6} />
              </div>
            </div>
            
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-navy border-b border-border pb-2">Premium Calculation Engine</h3>
              <div className="input-group">
                <label className="input-label">Base Premium per Graduate (₹/yr)</label>
                <input type="number" className="input" defaultValue={1200} />
              </div>
              <div className="input-group">
                <label className="input-label">Govt Subsidy Percentage (%)</label>
                <input type="number" className="input" defaultValue={100} />
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-border flex justify-end">
            <button className="btn btn-primary" onClick={handleSave} disabled={saving}>
              {saving ? "Saving..." : <><Save className="w-4 h-4" /> Save Configuration</>}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
