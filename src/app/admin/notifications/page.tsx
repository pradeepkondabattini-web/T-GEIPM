"use client";
import { useState } from "react";
import { Bell, Send, Users, Megaphone, CheckCircle2, Filter } from "lucide-react";
import { toast } from "sonner";

const TEMPLATES = [
  { id: "benefit_payment", name: "Benefit Payment Notice", body: "Your monthly benefit payment of ₹{amount} has been processed and will be credited by {date}." },
  { id: "assessment_reminder", name: "Assessment Reminder", body: "Complete your pending assessments to boost your employability score and unlock better benefits." },
  { id: "job_alert", name: "Job Opportunity Alert", body: "New job matches are available in your district. Log in to T-GEIP to view {count} matching positions." },
  { id: "fraud_notice", name: "Verification Required", body: "Your account requires re-verification. Please log in to T-GEIP and update your documents within 7 days." },
  { id: "custom", name: "Custom Message", body: "" },
];

const BROADCAST_HISTORY = [
  { id: "bc_001", subject: "June 2024 Benefit Payments Processed", recipients: 98210, channels: ["SMS", "Email"], status: "SENT", sent: "01 Jun 2024 08:00", open_rate: "72%" },
  { id: "bc_002", subject: "Assessment Center — New Tests Available", recipients: 145800, channels: ["Email", "Push"], status: "SENT", sent: "25 May 2024 10:00", open_rate: "58%" },
  { id: "bc_003", subject: "T-GEIP Portal Maintenance — 2 Jun 2024", recipients: 424810, channels: ["SMS", "Email", "Push"], status: "SENT", sent: "01 May 2024 12:00", open_rate: "81%" },
];

export default function AdminNotificationsPage() {
  const [template, setTemplate] = useState(TEMPLATES[0]);
  const [subject, setSubject] = useState("");
  const [body, setBody] = useState(TEMPLATES[0].body);
  const [audience, setAudience] = useState("ALL_GRADUATES");
  const [channels, setChannels] = useState<Set<string>>(new Set(["EMAIL", "SMS"]));
  const [sending, setSending] = useState(false);

  const toggleChannel = (c: string) => setChannels(cs => { const n = new Set(cs); n.has(c) ? n.delete(c) : n.add(c); return n; });

  const handleSend = () => {
    setSending(true);
    setTimeout(() => { setSending(false); toast.success("Broadcast sent to 98,210 recipients!"); }, 2000);
  };

  const audienceCount: Record<string, string> = {
    ALL_GRADUATES: "4,24,810", BENEFIT_ACTIVE: "98,210", AT_RISK: "55,800", UNVERIFIED: "41,200", EMPLOYED: "1,82,340"
  };

  return (
    <div className="max-w-5xl mx-auto space-y-5">
      <h1 className="text-xl font-bold text-white">Broadcast Notifications</h1>
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-5">
        {/* Compose */}
        <div className="lg:col-span-3 card p-6 space-y-4">
          <h2 className="font-semibold text-white text-sm">Compose Broadcast</h2>
          <div className="input-group">
            <label className="input-label">Message Template</label>
            <select className="input text-sm" onChange={e => {
              const t = TEMPLATES.find(t => t.id === e.target.value) || TEMPLATES[0];
              setTemplate(t); setBody(t.body);
            }}>
              {TEMPLATES.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
            </select>
          </div>
          <div className="input-group">
            <label className="input-label">Subject / Title</label>
            <input className="input text-sm" placeholder="e.g., June 2024 Benefit Payment" value={subject} onChange={e => setSubject(e.target.value)} />
          </div>
          <div className="input-group">
            <label className="input-label">Message Body</label>
            <textarea className="input text-sm min-h-[100px] resize-none" value={body} onChange={e => setBody(e.target.value)} />
          </div>
          <div className="input-group">
            <label className="input-label">Target Audience</label>
            <select className="input text-sm" value={audience} onChange={e => setAudience(e.target.value)}>
              <option value="ALL_GRADUATES">All Graduates (4,24,810)</option>
              <option value="BENEFIT_ACTIVE">Active Beneficiaries (98,210)</option>
              <option value="AT_RISK">AT_RISK Category (55,800)</option>
              <option value="UNVERIFIED">Unverified Aadhaar (41,200)</option>
              <option value="EMPLOYED">Employed Graduates (1,82,340)</option>
            </select>
            <div className="text-xs text-slate-500 mt-1 flex items-center gap-1.5">
              <Users className="w-3 h-3" /> Will reach: <span className="text-indigo-400 font-semibold">{audienceCount[audience]}</span> recipients
            </div>
          </div>
          <div className="input-group">
            <label className="input-label">Delivery Channels</label>
            <div className="flex gap-2">
              {["EMAIL", "SMS", "PUSH", "WHATSAPP"].map(ch => (
                <button key={ch} onClick={() => toggleChannel(ch)}
                  className={`btn btn-sm ${channels.has(ch) ? "btn-secondary" : "btn-ghost border border-white/10"}`}>
                  {channels.has(ch) ? "✓ " : ""}{ch}
                </button>
              ))}
            </div>
          </div>
          <button onClick={handleSend} disabled={sending || !subject || !body} className="btn btn-primary w-full">
            {sending ? "Sending…" : <><Send className="w-4 h-4" /> Send Broadcast</>}
          </button>
        </div>
        {/* History */}
        <div className="lg:col-span-2 space-y-3">
          <h2 className="font-semibold text-white text-sm">Broadcast History</h2>
          {BROADCAST_HISTORY.map(b => (
            <div key={b.id} className="card p-4">
              <div className="font-medium text-sm text-white mb-1">{b.subject}</div>
              <div className="flex flex-wrap gap-2 text-[11px] text-slate-400 mb-2">
                <span>{b.sent}</span>
                <span>·</span>
                <span>{b.recipients.toLocaleString()} recipients</span>
                <span>·</span>
                <span className="text-teal-400">{b.open_rate} open rate</span>
              </div>
              <div className="flex gap-1.5">
                {b.channels.map(c => <span key={c} className="badge badge-gray text-[9px]">{c}</span>)}
                <span className="badge badge-green text-[9px] ml-auto">{b.status}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
