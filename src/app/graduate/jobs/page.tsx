"use client";

import { useState } from "react";
import { MapPin, Building2, Clock, ChevronRight, Search, Filter, Target, Bookmark, ExternalLink, Briefcase, TrendingUp } from "lucide-react";
import { toast } from "sonner";

const JOBS = [
  { id: "1", title: "Junior Software Developer", company: "Cyient Ltd", logo: "CY", location: "Hyderabad", district: "Rangareddy", salary: "4-6 LPA", salaryMin: 400000, salaryMax: 600000, match: 94, type: "Full Time", mode: "Hybrid", skills: ["Python", "JavaScript", "SQL"], posted: "2d ago", openings: 5, exp: "0-2 yrs", industry: "IT" },
  { id: "2", title: "Data Analyst", company: "TCS", logo: "TC", location: "Hyderabad", district: "Hyderabad", salary: "3.5-5 LPA", salaryMin: 350000, salaryMax: 500000, match: 88, type: "Full Time", mode: "Office", skills: ["SQL", "Python", "Excel"], posted: "1d ago", openings: 10, exp: "0-1 yr", industry: "IT" },
  { id: "3", title: "Python Developer", company: "Infosys BPM", logo: "IF", location: "Hyderabad", district: "Hyderabad", salary: "3-4.5 LPA", salaryMin: 300000, salaryMax: 450000, match: 82, type: "Full Time", mode: "Remote", skills: ["Python", "Django", "REST API"], posted: "3d ago", openings: 8, exp: "0-2 yrs", industry: "IT" },
  { id: "4", title: "Test Engineer", company: "Wipro", logo: "WP", location: "Hyderabad", district: "Medchal-Malkajgiri", salary: "3-4 LPA", salaryMin: 300000, salaryMax: 400000, match: 76, type: "Full Time", mode: "Office", skills: ["Manual Testing", "Selenium", "JIRA"], posted: "5d ago", openings: 15, exp: "0-1 yr", industry: "IT" },
  { id: "5", title: "Accounts Executive", company: "Deloitte India", logo: "DL", location: "Hyderabad", district: "Hyderabad", salary: "3.5-5 LPA", salaryMin: 350000, salaryMax: 500000, match: 71, type: "Full Time", mode: "Office", skills: ["Accounting", "Tally", "Excel"], posted: "1w ago", openings: 4, exp: "0-2 yrs", industry: "BFSI" },
  { id: "6", title: "Mechanical Design Engineer", company: "Bharat Dynamics", logo: "BD", location: "Hyderabad", district: "Hyderabad", salary: "4-5.5 LPA", salaryMin: 400000, salaryMax: 550000, match: 68, type: "Full Time", mode: "Office", skills: ["AutoCAD", "SolidWorks", "GD&T"], posted: "4d ago", openings: 3, exp: "0-1 yr", industry: "Defence" },
  { id: "7", title: "HR Executive (Fresher)", company: "Syntel Inc", logo: "SY", location: "Warangal", district: "Warangal Urban", salary: "2.5-3.5 LPA", salaryMin: 250000, salaryMax: 350000, match: 62, type: "Full Time", mode: "Office", skills: ["Communication", "MS Office", "Recruitment"], posted: "6d ago", openings: 6, exp: "0-1 yr", industry: "IT" },
  { id: "8", title: "Pharmacist", company: "Apollo Hospitals", logo: "AH", location: "Hyderabad", district: "Hyderabad", salary: "3-4 LPA", salaryMin: 300000, salaryMax: 400000, match: 55, type: "Full Time", mode: "Office", skills: ["Pharmacy", "Patient Care", "Drug Dispensing"], posted: "3d ago", openings: 12, exp: "0-2 yrs", industry: "Healthcare" },
];

const INDUSTRIES = ["All", "IT", "BFSI", "Healthcare", "Manufacturing", "Defence", "Education"];
const MODES = ["All", "Office", "Remote", "Hybrid"];

export default function JobsPage() {
  const [search, setSearch] = useState("");
  const [industry, setIndustry] = useState("All");
  const [mode, setMode] = useState("All");
  const [saved, setSaved] = useState<string[]>([]);
  const [applied, setApplied] = useState<string[]>([]);
  const [selected, setSelected] = useState(JOBS[0]);

  const filtered = JOBS.filter(j =>
    (j.title.toLowerCase().includes(search.toLowerCase()) ||
     j.company.toLowerCase().includes(search.toLowerCase())) &&
    (industry === "All" || j.industry === industry) &&
    (mode === "All" || j.mode === mode)
  );

  const toggleSave = (id: string) => {
    setSaved(s => s.includes(id) ? s.filter(x => x !== id) : [...s, id]);
    toast.success(saved.includes(id) ? "Job removed from saved" : "Job saved!");
  };

  const handleApply = (job: typeof JOBS[0]) => {
    if (applied.includes(job.id)) { toast.info("Already applied!"); return; }
    setApplied(a => [...a, job.id]);
    toast.success(`Applied to ${job.title} at ${job.company}!`);
  };

  const matchColor = (m: number) => m >= 80 ? "#14b8a6" : m >= 60 ? "#6470f3" : "#f59e0b";

  return (
    <div className="max-w-7xl mx-auto space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-white">AI Job Recommendations</h1>
          <p className="text-sm text-slate-400">{filtered.length} jobs matched to your profile</p>
        </div>
        <div className="badge badge-brand">{JOBS[0].match}% Top Match</div>
      </div>

      {/* Filters */}
      <div className="card p-4 flex flex-wrap gap-3">
        <div className="relative flex-1 min-w-48">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input className="input pl-9" placeholder="Search jobs or companies..."
            value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <div className="tab-list flex-shrink-0">
          {INDUSTRIES.map(ind => (
            <button key={ind} className={`tab-item text-[11px] ${industry === ind ? "active" : ""}`}
              onClick={() => setIndustry(ind)}>{ind}</button>
          ))}
        </div>
        <div className="tab-list flex-shrink-0">
          {MODES.map(m => (
            <button key={m} className={`tab-item text-[11px] ${mode === m ? "active" : ""}`}
              onClick={() => setMode(m)}>{m}</button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
        {/* Job List */}
        <div className="lg:col-span-2 space-y-2 max-h-[700px] overflow-y-auto pr-1">
          {filtered.map(job => (
            <div key={job.id}
              className={`card p-4 cursor-pointer transition-all ${selected.id === job.id ? "border-indigo-500/50 bg-indigo-500/5" : ""}`}
              onClick={() => setSelected(job)}>
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xs font-bold flex-shrink-0"
                  style={{ background: "rgba(100,112,243,0.15)", color: "#8195f8" }}>
                  {job.logo}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between">
                    <div className="font-medium text-sm text-white truncate">{job.title}</div>
                    <div className="flex items-center gap-1 text-[11px] font-bold flex-shrink-0 ml-2"
                      style={{ color: matchColor(job.match) }}>
                      <Target className="w-3 h-3" /> {job.match}%
                    </div>
                  </div>
                  <div className="text-xs text-slate-400 mt-0.5">{job.company} · {job.location}</div>
                  <div className="flex items-center gap-2 mt-1.5">
                    <span className="badge badge-gray text-[10px]">{job.salary}</span>
                    <span className={`badge text-[10px] ${job.mode === "Remote" ? "badge-teal" : job.mode === "Hybrid" ? "badge-brand" : "badge-gray"}`}>
                      {job.mode}
                    </span>
                    <span className="text-[10px] text-slate-500 ml-auto">{job.posted}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Job Detail */}
        <div className="lg:col-span-3 card p-6 sticky top-20 max-h-[700px] overflow-y-auto">
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-start gap-3">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center text-sm font-bold"
                style={{ background: "rgba(100,112,243,0.15)", color: "#8195f8" }}>
                {selected.logo}
              </div>
              <div>
                <h2 className="text-lg font-bold text-white">{selected.title}</h2>
                <div className="text-sm text-slate-400 flex items-center gap-2">
                  <Building2 className="w-4 h-4" /> {selected.company}
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button onClick={() => toggleSave(selected.id)}
                className={`p-2 rounded-lg transition-all ${saved.includes(selected.id) ? "text-amber-400 bg-amber-500/10" : "text-slate-400 hover:text-white hover:bg-white/5"}`}>
                <Bookmark className={`w-4 h-4 ${saved.includes(selected.id) ? "fill-current" : ""}`} />
              </button>
              <button className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/5">
                <ExternalLink className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Match Score */}
          <div className="p-4 rounded-xl mb-4" style={{ background: `${matchColor(selected.match)}15`, border: `1px solid ${matchColor(selected.match)}30` }}>
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm font-semibold text-white">Profile Match</div>
                <div className="text-xs text-slate-400 mt-0.5">Based on your skills, score and location</div>
              </div>
              <div className="text-3xl font-bold" style={{ color: matchColor(selected.match) }}>{selected.match}%</div>
            </div>
            <div className="progress-bar mt-2">
              <div className="progress-fill" style={{ width: `${selected.match}%`, background: matchColor(selected.match) }} />
            </div>
          </div>

          {/* Job Meta */}
          <div className="grid grid-cols-2 gap-3 mb-5">
            {[
              { label: "Location", value: selected.location, icon: MapPin },
              { label: "Salary", value: selected.salary, icon: TrendingUp },
              { label: "Experience", value: selected.exp, icon: Briefcase },
              { label: "Openings", value: `${selected.openings} positions`, icon: Building2 },
              { label: "Work Mode", value: selected.mode, icon: Clock },
              { label: "Job Type", value: selected.type, icon: Target },
            ].map(m => {
              const Icon = m.icon;
              return (
                <div key={m.label} className="flex items-center gap-2 text-sm">
                  <Icon className="w-4 h-4 text-slate-500 flex-shrink-0" />
                  <div>
                    <div className="text-[10px] text-slate-500">{m.label}</div>
                    <div className="text-sm text-slate-200">{m.value}</div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Required Skills */}
          <div className="mb-5">
            <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Required Skills</div>
            <div className="flex flex-wrap gap-2">
              {selected.skills.map(skill => (
                <span key={skill} className="badge badge-brand">{skill}</span>
              ))}
            </div>
          </div>

          {/* Description */}
          <div className="mb-5">
            <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Job Description</div>
            <p className="text-sm text-slate-400 leading-relaxed">
              We are looking for a talented and motivated {selected.title} to join our growing team at {selected.company}.
              As a fresher-friendly role, you will be trained and mentored by senior professionals.
              This is an excellent opportunity for recent graduates from Telangana to kick-start their career
              in the {selected.industry} industry with a competitive salary package.
            </p>
          </div>

          {/* CTA */}
          <div className="flex gap-3">
            <button onClick={() => handleApply(selected)}
              className={`btn flex-1 ${applied.includes(selected.id) ? "btn-ghost" : "btn-primary"}`}
              disabled={applied.includes(selected.id)}>
              {applied.includes(selected.id) ? (
                <><ChevronRight className="w-4 h-4" /> Applied Successfully</>
              ) : (
                <><Briefcase className="w-4 h-4" /> Apply Now</>
              )}
            </button>
            <button onClick={() => toggleSave(selected.id)} className="btn btn-secondary">
              <Bookmark className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
