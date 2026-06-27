"use client";
import { User, Camera, Save, CheckCircle2 } from "lucide-react";
import { useState } from "react";

export default function ProfilePage() {
  const [saved, setSaved] = useState(false);
  const handleSave = () => { setSaved(true); setTimeout(() => setSaved(false), 2000); };

  return (
    <div className="max-w-3xl mx-auto space-y-5">
      <h1 className="text-xl font-bold text-white">My Profile</h1>
      <div className="card p-6">
        <div className="flex items-center gap-4 mb-6 pb-6 border-b border-white/5">
          <div className="relative">
            <div className="w-16 h-16 rounded-full flex items-center justify-center text-xl font-bold text-white"
              style={{ background: "linear-gradient(135deg, #4f52e7, #14b8a6)" }}>RK</div>
            <button className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-indigo-500 flex items-center justify-center">
              <Camera className="w-3 h-3 text-white" />
            </button>
          </div>
          <div>
            <div className="font-semibold text-white">Ravi Kumar</div>
            <div className="text-xs text-slate-400">TCID: TG24738291847</div>
            <span className="badge badge-green text-[10px] mt-1">Aadhaar Verified ✓</span>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            { label: "First Name", value: "Ravi", type: "text" },
            { label: "Last Name", value: "Kumar", type: "text" },
            { label: "Mobile Number", value: "+91 9876543210", type: "tel" },
            { label: "Email Address", value: "ravi.kumar@email.com", type: "email" },
            { label: "Date of Birth", value: "2001-05-15", type: "date" },
            { label: "District", value: "Hyderabad", type: "text" },
            { label: "Degree", value: "B.Tech – Computer Science", type: "text" },
            { label: "Institution", value: "Osmania University", type: "text" },
            { label: "Graduation Year", value: "2024", type: "number" },
            { label: "CGPA", value: "7.8", type: "number" },
          ].map(f => (
            <div key={f.label} className="input-group">
              <label className="input-label">{f.label}</label>
              <input className="input" type={f.type} defaultValue={f.value} />
            </div>
          ))}
        </div>
        <button onClick={handleSave} className="btn btn-primary mt-6">
          {saved ? <><CheckCircle2 className="w-4 h-4" /> Saved!</> : <><Save className="w-4 h-4" /> Save Profile</>}
        </button>
      </div>
    </div>
  );
}
