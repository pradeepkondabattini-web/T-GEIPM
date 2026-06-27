"use client";
import { Settings, Bell, Shield, Eye, Globe, LogOut } from "lucide-react";
export default function SettingsPage() {
  return (
    <div className="max-w-2xl mx-auto space-y-5">
      <h1 className="text-xl font-bold text-white">Settings</h1>
      {[
        { icon: Bell, title: "Notifications", items: ["Email alerts for new job matches", "SMS for benefit payments", "Weekly score report"] },
        { icon: Shield, title: "Privacy & Security", items: ["Two-factor authentication (enabled)", "Aadhaar data encrypted", "Session timeout: 30 minutes"] },
        { icon: Eye, title: "Profile Visibility", items: ["Profile visible to employers", "Resume shared via T-GEIP link", "Skills visible in job board"] },
        { icon: Globe, title: "Language & Region", items: ["Language: English", "Region: Telangana, India", "Currency: INR ₹"] },
      ].map(section => {
        const Icon = section.icon;
        return (
          <div key={section.title} className="card p-5">
            <div className="flex items-center gap-2 mb-4">
              <Icon className="w-4 h-4 text-indigo-400" />
              <h2 className="font-semibold text-white text-sm">{section.title}</h2>
            </div>
            <div className="space-y-2">
              {section.items.map(item => (
                <div key={item} className="flex items-center justify-between py-2 border-b border-white/4 last:border-0">
                  <span className="text-sm text-slate-300">{item}</span>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" className="sr-only" defaultChecked />
                    <div className="w-9 h-5 rounded-full transition-colors" style={{ background: "linear-gradient(135deg, #4f52e7, #14b8a6)" }}>
                      <div className="w-3.5 h-3.5 rounded-full bg-white translate-x-4 translate-y-[3px] transition-transform" />
                    </div>
                  </label>
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
