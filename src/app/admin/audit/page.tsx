"use client";

import { useState } from "react";
import { Shield, Search, Clock, User, Database, AlertTriangle, CheckCircle2, Filter, Download, ChevronRight } from "lucide-react";

// ── Mock audit log data ─────────────────────────────────────────
type AuditAction = "LOGIN" | "PROFILE_UPDATE" | "BENEFIT_PAYMENT" | "FRAUD_FLAG" | "ADMIN_CONFIG" | "EXPORT" | "DELETE" | "VERIFICATION";

const ACTION_CONFIG: Record<AuditAction, { badge: string; icon: React.ElementType; color: string }> = {
  LOGIN:           { badge: "badge-brand",  icon: User,          color: "#6470f3" },
  PROFILE_UPDATE:  { badge: "badge-teal",   icon: CheckCircle2,  color: "#14b8a6" },
  BENEFIT_PAYMENT: { badge: "badge-green",  icon: CheckCircle2,  color: "#22c55e" },
  FRAUD_FLAG:      { badge: "badge-red",    icon: AlertTriangle, color: "#ef4444" },
  ADMIN_CONFIG:    { badge: "badge-orange", icon: Shield,        color: "#f97316" },
  EXPORT:          { badge: "badge-gray",   icon: Download,      color: "#94a3b8" },
  DELETE:          { badge: "badge-red",    icon: AlertTriangle, color: "#ef4444" },
  VERIFICATION:    { badge: "badge-teal",   icon: CheckCircle2,  color: "#14b8a6" },
};

interface AuditLog {
  id: string;
  timestamp: string;
  action: AuditAction;
  actor_name: string;
  actor_role: string;
  actor_ip: string;
  target_type: string;
  target_id: string;
  description: string;
  status: "SUCCESS" | "FAILURE" | "WARNING";
  session_id: string;
}

const LOGS: AuditLog[] = [
  { id: "log_001", timestamp: "2024-06-13 23:58:12", action: "BENEFIT_PAYMENT", actor_name: "System Auto", actor_role: "SYSTEM", actor_ip: "10.0.0.1", target_type: "BENEFICIARY", target_id: "ben_2847", description: "Monthly benefit payment of ₹3,000 processed via PFMS for TCID TG24738291847", status: "SUCCESS", session_id: "sys_june_batch" },
  { id: "log_002", timestamp: "2024-06-13 22:14:35", action: "FRAUD_FLAG", actor_name: "Fraud Engine", actor_role: "SYSTEM", actor_ip: "10.0.0.2", target_type: "GRADUATE", target_id: "grad_0042", description: "Fraud rule FR003 triggered: EPFO employment record found for TCID TG24234567", status: "WARNING", session_id: "fraud_scan_daily" },
  { id: "log_003", timestamp: "2024-06-13 18:32:01", action: "ADMIN_CONFIG", actor_name: "Suresh Kumar (Admin)", actor_role: "SUPER_ADMIN", actor_ip: "203.0.113.45", target_type: "BENEFIT_PLAN", target_id: "SGS-2024", description: "Modified benefit plan amount: ₹2,500 → ₹3,000. Effective July 2024.", status: "SUCCESS", session_id: "sess_admin_a182" },
  { id: "log_004", timestamp: "2024-06-13 16:45:22", action: "VERIFICATION", actor_name: "Aadhaar Service", actor_role: "SYSTEM", actor_ip: "10.0.0.3", target_type: "GRADUATE", target_id: "grad_0128", description: "Aadhaar OTP verification successful for TCID TG24845621037. Hash stored.", status: "SUCCESS", session_id: "aadhaar_otp_session" },
  { id: "log_005", timestamp: "2024-06-13 14:20:10", action: "EXPORT", actor_name: "Priya Sharma (Admin)", actor_role: "DISTRICT_ADMIN", actor_ip: "192.168.1.102", target_type: "REPORT", target_id: "rpt_june_hyderabad", description: "Exported graduate registry CSV for Hyderabad district — 12,420 records", status: "SUCCESS", session_id: "sess_dist_admin_b291" },
  { id: "log_006", timestamp: "2024-06-13 13:05:44", action: "LOGIN", actor_name: "Ravi Kumar (Graduate)", actor_role: "GRADUATE", actor_ip: "106.51.234.88", target_type: "USER", target_id: "user_3847", description: "Successful login with MFA. JWT issued. Session started.", status: "SUCCESS", session_id: "sess_grad_c492" },
  { id: "log_007", timestamp: "2024-06-13 11:28:33", action: "LOGIN", actor_name: "Unknown", actor_role: "UNKNOWN", actor_ip: "185.220.101.54", target_type: "USER", target_id: "user_1204", description: "Failed login attempt — incorrect OTP (attempt 3/3). Account temporarily locked.", status: "FAILURE", session_id: "—" },
  { id: "log_008", timestamp: "2024-06-13 09:14:01", action: "PROFILE_UPDATE", actor_name: "Anitha Reddy (Graduate)", actor_role: "GRADUATE", actor_ip: "49.37.150.90", target_type: "GRADUATE", target_id: "grad_0089", description: "Updated skills list: added Python, React.js. Employability score recalculated: 58 → 65.", status: "SUCCESS", session_id: "sess_grad_d501" },
  { id: "log_009", timestamp: "2024-06-12 19:42:15", action: "DELETE", actor_name: "Venkat Rao (Admin)", actor_role: "SUPER_ADMIN", actor_ip: "10.1.0.45", target_type: "FRAUD_CASE", target_id: "FC007", description: "Dismissed fraud case FC007 for TCID TG24789012 — false positive confirmed.", status: "SUCCESS", session_id: "sess_admin_e614" },
  { id: "log_010", timestamp: "2024-06-12 15:30:09", action: "BENEFIT_PAYMENT", actor_name: "System Auto", actor_role: "SYSTEM", actor_ip: "10.0.0.1", target_type: "BENEFICIARY", target_id: "ben_1023", description: "Payment FAILED for beneficiary ben_1023 — invalid bank account IFSC code.", status: "FAILURE", session_id: "sys_june_batch" },
  { id: "log_011", timestamp: "2024-06-12 12:10:55", action: "ADMIN_CONFIG", actor_name: "Suresh Kumar (Admin)", actor_role: "SUPER_ADMIN", actor_ip: "203.0.113.45", target_type: "FRAUD_RULE", target_id: "FR001", description: "Updated fraud rule FR001 threshold: score contribution 90 → 100 for duplicate Aadhaar.", status: "SUCCESS", session_id: "sess_admin_f720" },
  { id: "log_012", timestamp: "2024-06-12 08:55:42", action: "EXPORT", actor_name: "Insurance Officer", actor_role: "INSURANCE_OFFICER", actor_ip: "172.16.0.22", target_type: "REPORT", target_id: "rpt_claims_june", description: "Exported pending insurance claims report (48 records) — PDF format.", status: "SUCCESS", session_id: "sess_ins_g830" },
];

const ACTION_TYPES: AuditAction[] = ["LOGIN", "PROFILE_UPDATE", "BENEFIT_PAYMENT", "FRAUD_FLAG", "ADMIN_CONFIG", "EXPORT", "DELETE", "VERIFICATION"];

export default function AuditLogsPage() {
  const [search, setSearch] = useState("");
  const [action, setAction] = useState("ALL");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [selected, setSelected] = useState<AuditLog | null>(null);

  const filtered = LOGS.filter(l =>
    (l.description.toLowerCase().includes(search.toLowerCase()) || l.actor_name.toLowerCase().includes(search.toLowerCase()) || l.target_id.includes(search)) &&
    (action === "ALL" || l.action === action) &&
    (statusFilter === "ALL" || l.status === statusFilter)
  );

  const totalSuccess = LOGS.filter(l => l.status === "SUCCESS").length;
  const totalFailure = LOGS.filter(l => l.status === "FAILURE").length;
  const totalWarning = LOGS.filter(l => l.status === "WARNING").length;

  return (
    <div className="space-y-5 max-w-screen-2xl mx-auto">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-xl font-bold text-white flex items-center gap-2">
            <Shield className="w-5 h-5 text-indigo-400" /> Audit Logs
          </h1>
          <p className="text-sm text-slate-400">Tamper-proof system activity log — all state-changing operations</p>
        </div>
        <button className="btn btn-secondary btn-sm"><Download className="w-4 h-4" /> Export Logs</button>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-3 gap-3">
        {[
          { label: "Success", value: totalSuccess, color: "#14b8a6", badge: "badge-green" },
          { label: "Warnings", value: totalWarning, color: "#f59e0b", badge: "badge-yellow" },
          { label: "Failures", value: totalFailure, color: "#ef4444", badge: "badge-red" },
        ].map((s, i) => (
          <div key={i} className="stat-card py-3 px-4">
            <div className="text-xl font-bold" style={{ color: s.color }}>{s.value}</div>
            <div className="text-xs text-slate-400">{s.label} today</div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3">
        <div className="relative flex-1 min-w-48">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input className="input pl-9 text-sm" placeholder="Search by actor, description, target ID..."
            value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <select className="input w-44 text-sm" value={action} onChange={e => setAction(e.target.value)}>
          <option value="ALL">All Actions</option>
          {ACTION_TYPES.map(a => <option key={a}>{a}</option>)}
        </select>
        <select className="input w-36 text-sm" value={statusFilter} onChange={e => setStatusFilter(e.target.value)}>
          <option value="ALL">All Status</option>
          <option>SUCCESS</option>
          <option>FAILURE</option>
          <option>WARNING</option>
        </select>
      </div>

      <div className={`grid gap-4 ${selected ? "grid-cols-1 xl:grid-cols-5" : "grid-cols-1"}`}>
        {/* Log Table */}
        <div className={`card overflow-hidden ${selected ? "xl:col-span-3" : ""}`}>
          <div className="overflow-x-auto">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Timestamp</th>
                  <th>Action</th>
                  <th>Actor</th>
                  <th>Target</th>
                  <th>Status</th>
                  <th>IP Address</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {filtered.map(log => {
                  const cfg = ACTION_CONFIG[log.action];
                  const Icon = cfg.icon;
                  return (
                    <tr key={log.id}
                      className={`cursor-pointer ${selected?.id === log.id ? "bg-indigo-500/5" : ""}`}
                      onClick={() => setSelected(s => s?.id === log.id ? null : log)}>
                      <td className="font-mono text-xs text-slate-400 whitespace-nowrap">{log.timestamp}</td>
                      <td>
                        <span className={`badge text-[10px] ${cfg.badge}`}>
                          <Icon className="w-3 h-3" /> {log.action}
                        </span>
                      </td>
                      <td>
                        <div className="text-sm text-slate-200">{log.actor_name}</div>
                        <div className="text-[10px] text-slate-500">{log.actor_role}</div>
                      </td>
                      <td>
                        <div className="text-xs text-slate-300">{log.target_type}</div>
                        <div className="text-[10px] text-slate-500 font-mono">{log.target_id}</div>
                      </td>
                      <td>
                        <span className={`badge text-[10px] ${log.status === "SUCCESS" ? "badge-green" : log.status === "FAILURE" ? "badge-red" : "badge-yellow"}`}>
                          {log.status}
                        </span>
                      </td>
                      <td className="text-xs font-mono text-slate-500">{log.actor_ip}</td>
                      <td>
                        <ChevronRight className="w-4 h-4 text-slate-600" />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <div className="px-4 py-2.5 border-t border-white/5 text-xs text-slate-500">
            Showing {filtered.length} of {LOGS.length} entries · Auto-refreshes every 30s
          </div>
        </div>

        {/* Log Detail */}
        {selected && (
          <div className="xl:col-span-2 card p-5 sticky top-20 animate-slide-up">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-semibold text-white text-sm">Log Detail</h2>
              <span className={`badge text-[10px] ${ACTION_CONFIG[selected.action].badge}`}>{selected.action}</span>
            </div>
            <div className="space-y-3">
              {[
                { label: "Log ID", value: selected.id },
                { label: "Timestamp", value: selected.timestamp },
                { label: "Actor", value: `${selected.actor_name} (${selected.actor_role})` },
                { label: "IP Address", value: selected.actor_ip },
                { label: "Target Type", value: selected.target_type },
                { label: "Target ID", value: selected.target_id },
                { label: "Session ID", value: selected.session_id },
                { label: "Status", value: selected.status },
              ].map(f => (
                <div key={f.label} className="flex flex-col gap-0.5 py-2 border-b border-white/4">
                  <span className="text-[10px] text-slate-500 uppercase">{f.label}</span>
                  <span className="text-sm text-slate-200 font-mono break-all">{f.value}</span>
                </div>
              ))}
              <div className="py-2">
                <span className="text-[10px] text-slate-500 uppercase block mb-1">Description</span>
                <p className="text-sm text-slate-300 leading-relaxed">{selected.description}</p>
              </div>
            </div>
            {selected.status === "FAILURE" && (
              <button className="btn btn-danger btn-sm w-full mt-4">Investigate Incident</button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
