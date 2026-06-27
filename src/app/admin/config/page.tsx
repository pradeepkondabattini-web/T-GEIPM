"use client";

import { useState } from "react";
import { Settings, Save, ShieldCheck, Users, Sliders, Database, Key } from "lucide-react";
import { toast } from "sonner";

export default function AdminConfigPage() {
  const [saving, setSaving] = useState(false);
  
  const handleSave = () => {
    setSaving(true);
    setTimeout(() => {
      setSaving(false);
      toast.success("System configurations updated successfully.");
    }, 1500);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-navy flex items-center gap-2">
            <Settings className="w-6 h-6 text-saffron" /> System Configuration
          </h1>
          <p className="text-sm text-slate-500">Manage platform parameters, rules, and access control</p>
        </div>
        <button className="btn btn-primary" onClick={handleSave} disabled={saving}>
          {saving ? "Saving..." : <><Save className="w-4 h-4" /> Save All Changes</>}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Benefit Plan Editor */}
        <div className="card h-full">
          <div className="p-4 border-b border-border bg-surface-50 flex items-center gap-2">
            <Database className="w-4 h-4 text-navy" />
            <h2 className="font-bold text-navy text-sm">Benefit Plan Editor</h2>
          </div>
          <div className="p-5 space-y-4">
             <div className="input-group">
                <label className="input-label">Base Monthly Support Amount (₹)</label>
                <input type="number" className="input" defaultValue={3000} />
              </div>
              <div className="input-group">
                <label className="input-label">Maximum Duration (Months)</label>
                <input type="number" className="input" defaultValue={6} />
              </div>
              <div className="input-group">
                <label className="input-label">Minimum Employability Score Required</label>
                <input type="number" className="input" defaultValue={40} />
              </div>
              <div className="flex items-center gap-2 mt-4">
                <input type="checkbox" id="require_aadhaar" defaultChecked className="w-4 h-4 accent-navy" />
                <label htmlFor="require_aadhaar" className="text-sm font-semibold text-navy cursor-pointer">Require Aadhaar & PFMS Verification</label>
              </div>
          </div>
        </div>

        {/* Fraud Rule Editor */}
        <div className="card h-full">
          <div className="p-4 border-b border-border bg-surface-50 flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-green" />
            <h2 className="font-bold text-navy text-sm">Fraud Rule Thresholds</h2>
          </div>
          <div className="p-5 space-y-4">
             <div className="input-group">
                <label className="input-label">High Risk Score Threshold (0-100)</label>
                <input type="number" className="input" defaultValue={85} />
                <span className="text-[10px] text-slate-500">Scores above this will automatically suspend benefits.</span>
              </div>
              <div className="input-group">
                <label className="input-label">Duplicate Account Sensitivity</label>
                <select className="input">
                  <option>Strict (Exact Match Only)</option>
                  <option>Moderate (Fuzzy Name Match)</option>
                  <option>High (AI Face Match Enabled)</option>
                </select>
              </div>
              <div className="flex items-center gap-2 mt-4">
                <input type="checkbox" id="auto_epfo" defaultChecked className="w-4 h-4 accent-navy" />
                <label htmlFor="auto_epfo" className="text-sm font-semibold text-navy cursor-pointer">Auto-run EPFO cross-check on claim submission</label>
              </div>
          </div>
        </div>

        {/* Role & Permissions */}
        <div className="card md:col-span-2">
          <div className="p-4 border-b border-border bg-surface-50 flex items-center gap-2">
            <Users className="w-4 h-4 text-saffron" />
            <h2 className="font-bold text-navy text-sm">Role & Permission Manager</h2>
          </div>
          <div className="p-0">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Role Name</th>
                  <th>Access Level</th>
                  <th>Users</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { role: "Super Administrator", access: "Full System Access", users: 4 },
                  { role: "Vigilance Officer", access: "Fraud & Audit Only", users: 12 },
                  { role: "Treasury Officer", access: "Benefits & Payments", users: 8 },
                  { role: "Support Agent", access: "Read-only + Messages", users: 45 },
                ].map((r, i) => (
                  <tr key={i}>
                    <td className="font-bold text-navy text-sm">{r.role}</td>
                    <td><span className="badge badge-gray bg-slate-100 text-[10px]">{r.access}</span></td>
                    <td className="font-semibold">{r.users}</td>
                    <td>
                      <button className="btn btn-ghost btn-sm text-navy font-semibold flex items-center gap-1">
                        <Key className="w-3 h-3" /> Edit Permissions
                      </button>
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
