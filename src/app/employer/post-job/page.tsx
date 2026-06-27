"use client";

import { useState } from "react";
import {
  Briefcase, MapPin, IndianRupee, Clock, Plus, GraduationCap,
  Zap, CheckCircle2, ChevronRight, Building2, Users
} from "lucide-react";
import { toast } from "sonner";

const SKILLS_LIST = [
  "Python", "JavaScript", "React.js", "Node.js", "Java", "SQL", "PostgreSQL",
  "MongoDB", "AWS", "Docker", "Git", "TypeScript", "Angular", "Vue.js",
  "Machine Learning", "Data Analysis", "Excel", "Communication", "Leadership",
  "Project Management", "AutoCAD", "MATLAB", "C++", "PHP", "Laravel",
];

const EXPERIENCE_OPTIONS = ["Fresher (0 yr)", "0–1 yr", "1–2 yrs", "2–3 yrs", "3+ yrs"];
const DEGREE_OPTIONS = ["Any", "B.Tech/B.E.", "B.Sc", "B.Com", "MBA", "M.Tech", "Diploma", "Any Graduate"];
const DISTRICTS = ["Any District", "Hyderabad", "Rangareddy", "Karimnagar", "Warangal", "Nizamabad", "Nalgonda", "Khammam"];
const INDUSTRIES = ["Information Technology", "Healthcare", "Manufacturing", "BFSI / Finance", "Logistics", "Education", "Retail", "Construction", "Agriculture", "Government"];

export default function PostJobPage() {
  const [skills, setSkills] = useState<string[]>([]);
  const [skillInput, setSkillInput] = useState("");
  const [form, setForm] = useState({
    title: "", description: "", industry: "", experience: "Fresher (0 yr)",
    degree: "Any", district: "Any District", minSalary: "", maxSalary: "",
    openings: "1", mode: "HYBRID", type: "FULL_TIME", deadline: "", minScore: "0",
  });
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);

  const set = (field: string, val: string) => setForm(f => ({ ...f, [field]: val }));

  const addSkill = (s: string) => {
    if (s && !skills.includes(s)) setSkills(sk => [...sk, s]);
    setSkillInput("");
  };

  const removeSkill = (s: string) => setSkills(sk => sk.filter(x => x !== s));

  const handleSubmit = () => {
    setSubmitted(true);
    toast.success("Job posting published! T-GEIP matching engine is finding candidates.");
  };

  if (submitted) {
    return (
      <div className="max-w-xl mx-auto">
        <div className="card p-8 text-center animate-slide-up">
          <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 bg-teal-500/15">
            <CheckCircle2 className="w-8 h-8 text-teal-400" />
          </div>
          <h2 className="text-xl font-bold text-white">Job Posted Successfully!</h2>
          <p className="text-slate-400 text-sm mt-2 mb-6">{form.title || "Your job"} is now live on T-GEIP.</p>
          <div className="grid grid-cols-3 gap-3 mb-6">
            {[
              { label: "Est. Matches", value: "48", color: "#6470f3" },
              { label: "Applications Expected", value: "12–20", color: "#14b8a6" },
              { label: "Response Time", value: "< 24 hrs", color: "#f59e0b" },
            ].map(m => (
              <div key={m.label} className="p-3 rounded-xl bg-white/3 border border-white/5 text-center">
                <div className="text-xl font-bold" style={{ color: m.color }}>{m.value}</div>
                <div className="text-[10px] text-slate-500 mt-0.5">{m.label}</div>
              </div>
            ))}
          </div>
          <div className="flex gap-3">
            <button onClick={() => { setSubmitted(false); setStep(1); setForm({ title: "", description: "", industry: "", experience: "Fresher (0 yr)", degree: "Any", district: "Any District", minSalary: "", maxSalary: "", openings: "1", mode: "HYBRID", type: "FULL_TIME", deadline: "", minScore: "0" }); setSkills([]); }}
              className="btn btn-secondary flex-1">Post Another Job</button>
            <a href="/employer/candidates" className="btn btn-primary flex-1">
              <Users className="w-4 h-4" /> View Candidates
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-5">
      <div>
        <h1 className="text-xl font-bold text-white">Post a Job</h1>
        <p className="text-sm text-slate-400">Reach verified T-GEIP graduates across Telangana</p>
      </div>

      {/* Step Indicator */}
      <div className="flex items-center gap-0">
        {["Basic Info", "Requirements", "Salary & Mode", "Preview"].map((s, i) => {
          const n = i + 1;
          const done = n < step;
          const current = n === step;
          return (
            <div key={s} className="flex items-center flex-1">
              <div className="flex flex-col items-center flex-shrink-0">
                <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all ${done ? "bg-teal-500 text-white" : current ? "bg-indigo-500 text-white ring-2 ring-indigo-500/30" : "bg-white/8 text-slate-500"}`}>
                  {done ? "✓" : n}
                </div>
                <div className={`text-[10px] mt-1 text-center ${current ? "text-white" : done ? "text-teal-400" : "text-slate-600"}`}>{s}</div>
              </div>
              {i < 3 && <div className={`h-0.5 flex-1 mx-1 mb-4 ${done ? "bg-teal-500" : "bg-white/8"}`} />}
            </div>
          );
        })}
      </div>

      <div className="card p-6 space-y-5 animate-slide-up">
        {/* Step 1: Basic Info */}
        {step === 1 && (
          <>
            <h2 className="font-semibold text-white">Basic Job Information</h2>
            <div className="input-group">
              <label className="input-label">Job Title *</label>
              <input className="input" placeholder="e.g., Junior Software Developer" value={form.title} onChange={e => set("title", e.target.value)} />
            </div>
            <div className="input-group">
              <label className="input-label">Job Description *</label>
              <textarea className="input min-h-[100px] resize-none" placeholder="Describe the role, responsibilities, and what you're looking for..."
                value={form.description} onChange={e => set("description", e.target.value)} />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="input-group">
                <label className="input-label">Industry</label>
                <select className="input" value={form.industry} onChange={e => set("industry", e.target.value)}>
                  <option value="">Select Industry</option>
                  {INDUSTRIES.map(i => <option key={i}>{i}</option>)}
                </select>
              </div>
              <div className="input-group">
                <label className="input-label">Number of Openings</label>
                <input type="number" className="input" min="1" value={form.openings} onChange={e => set("openings", e.target.value)} />
              </div>
              <div className="input-group">
                <label className="input-label">Application Deadline</label>
                <input type="date" className="input" value={form.deadline} onChange={e => set("deadline", e.target.value)} />
              </div>
              <div className="input-group">
                <label className="input-label">Preferred District</label>
                <select className="input" value={form.district} onChange={e => set("district", e.target.value)}>
                  {DISTRICTS.map(d => <option key={d}>{d}</option>)}
                </select>
              </div>
            </div>
          </>
        )}

        {/* Step 2: Requirements */}
        {step === 2 && (
          <>
            <h2 className="font-semibold text-white">Candidate Requirements</h2>
            <div className="grid grid-cols-2 gap-4">
              <div className="input-group">
                <label className="input-label">Experience Required</label>
                <select className="input" value={form.experience} onChange={e => set("experience", e.target.value)}>
                  {EXPERIENCE_OPTIONS.map(e => <option key={e}>{e}</option>)}
                </select>
              </div>
              <div className="input-group">
                <label className="input-label">Minimum Degree</label>
                <select className="input" value={form.degree} onChange={e => set("degree", e.target.value)}>
                  {DEGREE_OPTIONS.map(d => <option key={d}>{d}</option>)}
                </select>
              </div>
            </div>
            <div className="input-group">
              <label className="input-label">Minimum Employability Score (0–100)</label>
              <div className="flex items-center gap-4">
                <input type="range" min="0" max="100" step="5" value={form.minScore}
                  onChange={e => set("minScore", e.target.value)}
                  className="flex-1 accent-indigo-500" />
                <div className="text-xl font-bold text-indigo-400 w-12 text-center">{form.minScore}</div>
              </div>
              <div className="text-xs text-slate-500 mt-1">
                Only graduates scoring ≥ {form.minScore} will see this posting.
                {Number(form.minScore) >= 70 && <span className="text-teal-400 ml-1">· Est. pool: ~28% of graduates</span>}
                {Number(form.minScore) >= 50 && Number(form.minScore) < 70 && <span className="text-indigo-400 ml-1">· Est. pool: ~63% of graduates</span>}
                {Number(form.minScore) < 50 && <span className="text-amber-400 ml-1">· Est. pool: all graduates</span>}
              </div>
            </div>
            <div className="input-group">
              <label className="input-label">Required Skills</label>
              <div className="flex gap-2 mb-2">
                <input className="input flex-1 text-sm" placeholder="Type a skill and press Enter..."
                  value={skillInput} onChange={e => setSkillInput(e.target.value)}
                  onKeyDown={e => e.key === "Enter" && addSkill(skillInput)} />
                <button className="btn btn-secondary btn-sm" onClick={() => addSkill(skillInput)}>
                  <Plus className="w-4 h-4" /> Add
                </button>
              </div>
              <div className="flex flex-wrap gap-1.5 mb-3">
                {skills.map(s => (
                  <button key={s} onClick={() => removeSkill(s)}
                    className="badge badge-brand text-[11px] cursor-pointer hover:bg-red-500/20 transition-colors">
                    {s} ×
                  </button>
                ))}
              </div>
              <div className="text-xs text-slate-500 mb-2">Quick add:</div>
              <div className="flex flex-wrap gap-1">
                {SKILLS_LIST.filter(s => !skills.includes(s)).slice(0, 12).map(s => (
                  <button key={s} onClick={() => addSkill(s)}
                    className="badge badge-gray text-[10px] cursor-pointer hover:badge-brand transition-colors">
                    + {s}
                  </button>
                ))}
              </div>
            </div>
          </>
        )}

        {/* Step 3: Salary & Mode */}
        {step === 3 && (
          <>
            <h2 className="font-semibold text-white">Salary & Work Mode</h2>
            <div className="grid grid-cols-2 gap-4">
              <div className="input-group">
                <label className="input-label">Min Annual Salary (LPA)</label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm">₹</span>
                  <input type="number" className="input pl-7" placeholder="3" value={form.minSalary} onChange={e => set("minSalary", e.target.value)} />
                </div>
              </div>
              <div className="input-group">
                <label className="input-label">Max Annual Salary (LPA)</label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm">₹</span>
                  <input type="number" className="input pl-7" placeholder="6" value={form.maxSalary} onChange={e => set("maxSalary", e.target.value)} />
                </div>
              </div>
            </div>
            <div className="input-group">
              <label className="input-label">Work Mode</label>
              <div className="grid grid-cols-3 gap-2">
                {(["ONSITE", "HYBRID", "REMOTE"] as const).map(mode => (
                  <button key={mode} onClick={() => set("mode", mode)}
                    className={`p-3 rounded-xl border text-sm font-medium transition-all ${form.mode === mode ? "border-indigo-500 bg-indigo-500/10 text-indigo-300" : "border-white/8 text-slate-400 hover:border-indigo-500/30"}`}>
                    {mode === "ONSITE" ? "🏢 On-site" : mode === "HYBRID" ? "🔀 Hybrid" : "🏠 Remote"}
                  </button>
                ))}
              </div>
            </div>
            <div className="input-group">
              <label className="input-label">Employment Type</label>
              <div className="grid grid-cols-3 gap-2">
                {(["FULL_TIME", "PART_TIME", "CONTRACT"] as const).map(type => (
                  <button key={type} onClick={() => set("type", type)}
                    className={`p-3 rounded-xl border text-sm font-medium transition-all ${form.type === type ? "border-teal-500 bg-teal-500/10 text-teal-300" : "border-white/8 text-slate-400 hover:border-teal-500/30"}`}>
                    {type.replace("_", " ")}
                  </button>
                ))}
              </div>
            </div>
          </>
        )}

        {/* Step 4: Preview */}
        {step === 4 && (
          <>
            <h2 className="font-semibold text-white">Preview & Publish</h2>
            <div className="p-5 rounded-xl border border-white/8 bg-white/2 space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: "rgba(100,112,243,0.15)" }}>
                  <Building2 className="w-5 h-5 text-indigo-400" />
                </div>
                <div>
                  <h3 className="font-bold text-white text-lg">{form.title || "Job Title"}</h3>
                  <div className="flex flex-wrap gap-3 text-xs text-slate-400 mt-1">
                    <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {form.district}</span>
                    <span className="flex items-center gap-1"><IndianRupee className="w-3 h-3" /> {form.minSalary}–{form.maxSalary} LPA</span>
                    <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {form.type.replace("_", " ")}</span>
                    <span>{form.mode}</span>
                    <span className="flex items-center gap-1"><Users className="w-3 h-3" /> {form.openings} opening(s)</span>
                  </div>
                </div>
              </div>
              {form.description && <p className="text-sm text-slate-300 leading-relaxed">{form.description}</p>}
              {skills.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                  {skills.map(s => <span key={s} className="badge badge-brand text-[10px]">{s}</span>)}
                </div>
              )}
              <div className="p-3 rounded-lg bg-indigo-500/5 border border-indigo-500/15">
                <div className="flex items-center gap-2 text-indigo-300 text-xs font-semibold mb-1">
                  <Zap className="w-3.5 h-3.5" /> T-GEIP Matching Engine
                </div>
                <p className="text-xs text-slate-400">This job will be automatically matched to ~48 graduates scoring above {form.minScore} with relevant skills.</p>
              </div>
            </div>
          </>
        )}
      </div>

      {/* Navigation */}
      <div className="flex gap-3">
        {step > 1 && (
          <button onClick={() => setStep(s => s - 1)} className="btn btn-ghost flex-1">← Back</button>
        )}
        {step < 4 ? (
          <button onClick={() => setStep(s => s + 1)} className="btn btn-primary flex-1">
            Continue <ChevronRight className="w-4 h-4" />
          </button>
        ) : (
          <button onClick={handleSubmit} className="btn btn-primary flex-1"
            style={{ background: "linear-gradient(135deg, #14b8a6, #0d9488)" }}>
            <Briefcase className="w-4 h-4" /> Publish Job Posting
          </button>
        )}
      </div>
    </div>
  );
}
