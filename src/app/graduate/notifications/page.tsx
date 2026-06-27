"use client";
import { Bell, CheckCircle2, Briefcase, CreditCard, AlertTriangle, Award } from "lucide-react";
import { useState } from "react";

const NOTIFS = [
  { id: 1, icon: Briefcase, color: "#14b8a6", title: "New Job Match", desc: "Cyient Ltd posted a role matching 94% to your profile.", time: "2 mins ago", read: false },
  { id: 2, icon: CreditCard, color: "#22c55e", title: "Benefit Payment Processed", desc: "₹3,000 June payment will be credited by 01 Jul 2024.", time: "1 hour ago", read: false },
  { id: 3, icon: Award, color: "#f59e0b", title: "Assessment Reminder", desc: "Complete Domain Knowledge Assessment for +8 score points.", time: "3 hours ago", read: true },
  { id: 4, icon: AlertTriangle, color: "#ef4444", title: "Profile Incomplete", desc: "Add 2 more skills to complete your profile (80%).", time: "Yesterday", read: true },
  { id: 5, icon: CheckCircle2, color: "#6470f3", title: "Registration Successful", desc: "Welcome to T-GEIP! Your TCID is TG24738291847.", time: "15 Jan 2024", read: true },
];

export default function NotificationsPage() {
  const [notifs, setNotifs] = useState(NOTIFS);
  const markAll = () => setNotifs(n => n.map(x => ({ ...x, read: true })));
  return (
    <div className="max-w-2xl mx-auto space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold text-white">Notifications</h1>
        <button onClick={markAll} className="btn btn-ghost btn-sm text-indigo-400">Mark all read</button>
      </div>
      <div className="space-y-2">
        {notifs.map(n => {
          const Icon = n.icon;
          return (
            <div key={n.id} onClick={() => setNotifs(ns => ns.map(x => x.id === n.id ? { ...x, read: true } : x))}
              className={`card p-4 cursor-pointer transition-all flex items-start gap-3 ${!n.read ? "border-indigo-500/20 bg-indigo-500/3" : ""}`}>
              <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ background: `${n.color}15`, border: `1px solid ${n.color}25` }}>
                <Icon className="w-4 h-4" style={{ color: n.color }} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <div className="font-medium text-sm text-white">{n.title}</div>
                  {!n.read && <div className="w-2 h-2 rounded-full bg-indigo-500 flex-shrink-0" />}
                </div>
                <div className="text-xs text-slate-400 mt-0.5">{n.desc}</div>
                <div className="text-[10px] text-slate-600 mt-1">{n.time}</div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
