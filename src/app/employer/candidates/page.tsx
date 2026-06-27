"use client";

import { useState, useMemo } from "react";
import {
  Search, SlidersHorizontal, Star, MapPin, GraduationCap,
  Award, Bookmark, MessageSquare, Eye, X, ChevronDown, Filter
} from "lucide-react";

// ── Candidate mock data ─────────────────────────────────────────
const CANDIDATES = Array.from({ length: 40 }, (_, i) => {
  const names = ["Ravi Kumar", "Priya Sharma", "Anitha Reddy", "Kiran Babu", "Swathi Nair",
    "Venkat Rao", "Divya Krishna", "Suresh Singh", "Lakshmi Devi", "Mohan Rao"];
  const districts = ["Hyderabad", "Rangareddy", "Karimnagar", "Warangal", "Nizamabad", "Nalgonda", "Khammam"];
  const degrees = ["B.Tech CSE", "B.Tech IT", "B.Sc CS", "MCA", "M.Tech", "B.Com", "MBA"];
  const allSkills = [
    ["Python", "SQL", "React.js", "Git"],
    ["Java", "Spring Boot", "MySQL", "REST API"],
    ["JavaScript", "Node.js", "MongoDB", "Docker"],
    ["Data Analysis", "Excel", "Power BI", "SQL"],
    ["AWS", "Linux", "Python", "Kubernetes"],
    ["React.js", "TypeScript", "GraphQL", "Redux"],
  ];
  const score = Math.floor(35 + Math.random() * 65);
  const cgpa = parseFloat((5.5 + Math.random() * 4.4).toFixed(1));
  return {
    id: `cand_${String(i + 1).padStart(3, "0")}`,
    tcid: `TG24${String(Math.floor(Math.random() * 999999999)).padStart(9, "0")}`,
    name: names[i % names.length] + (i > 9 ? ` ${i}` : ""),
    degree: degrees[i % degrees.length],
    institution: ["Osmania University", "JNTU Hyderabad", "NIT Warangal", "Kakatiya University"][i % 4],
    graduation_year: 2023 + (i % 2),
    cgpa,
    district: districts[i % districts.length],
    score,
    category: score >= 70 ? "HIGH" : score >= 50 ? "MEDIUM" : "LOW",
    skills: allSkills[i % allSkills.length],
    aadhaar_verified: Math.random() > 0.1,
    certifications: Math.floor(Math.random() * 4),
    match_pct: Math.floor(55 + Math.random() * 45),
    shortlisted: false,
  };
});

const CAT_BADGE: Record<string, string> = {
  HIGH: "badge-teal", MEDIUM: "badge-brand", LOW: "badge-yellow",
};

export default function CandidateSearchPage() {
  const [search, setSearch] = useState("");
  const [minScore, setMinScore] = useState(0);
  const [district, setDistrict] = useState("All");
  const [degree, setDegree] = useState("All");
  const [minMatch, setMinMatch] = useState(0);
  const [shortlistedIds, setShortlistedIds] = useState<Set<string>>(new Set());
  const [selected, setSelected] = useState<typeof CANDIDATES[0] | null>(null);
  const [showFilters, setShowFilters] = useState(false);

  const filtered = useMemo(() => {
    return CANDIDATES.filter(c =>
      (c.name.toLowerCase().includes(search.toLowerCase()) ||
        c.skills.some(s => s.toLowerCase().includes(search.toLowerCase())) ||
        c.tcid.includes(search)) &&
      c.score >= minScore &&
      c.match_pct >= minMatch &&
      (district === "All" || c.district === district) &&
      (degree === "All" || c.degree.includes(degree))
    ).sort((a, b) => b.match_pct - a.match_pct);
  }, [search, minScore, district, degree, minMatch]);

  const toggleShortlist = (id: string) => {
    setShortlistedIds(s => {
      const n = new Set(s);
      n.has(id) ? n.delete(id) : n.add(id);
      return n;
    });
  };

  return (
    <div className="space-y-5 max-w-screen-2xl mx-auto">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-xl font-bold text-white">Candidate Search</h1>
          <p className="text-sm text-slate-400">
            {filtered.length} matching graduates · {shortlistedIds.size} shortlisted
          </p>
        </div>
        <div className="flex gap-2">
          {shortlistedIds.size > 0 && (
            <button className="btn btn-primary btn-sm">
              <MessageSquare className="w-4 h-4" /> Contact {shortlistedIds.size} Shortlisted
            </button>
          )}
        </div>
      </div>

      {/* Search + Filter Bar */}
      <div className="card p-4 space-y-3">
        <div className="flex gap-3 flex-wrap">
          <div className="relative flex-1 min-w-48">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input className="input pl-9 text-sm" placeholder="Search by name, skill, TCID..."
              value={search} onChange={e => setSearch(e.target.value)} />
          </div>
          <button onClick={() => setShowFilters(f => !f)}
            className={`btn btn-sm ${showFilters ? "btn-secondary" : "btn-ghost border border-white/10"}`}>
            <SlidersHorizontal className="w-4 h-4" /> Filters
            {(minScore > 0 || minMatch > 0 || district !== "All" || degree !== "All") && (
              <span className="w-4 h-4 rounded-full bg-indigo-500 text-white text-[9px] flex items-center justify-center">
                {[minScore > 0, minMatch > 0, district !== "All", degree !== "All"].filter(Boolean).length}
              </span>
            )}
          </button>
        </div>

        {showFilters && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-2 border-t border-white/5 animate-slide-up">
            <div className="input-group">
              <label className="input-label">Min T-GEIP Score: <span className="text-indigo-400 font-bold">{minScore}+</span></label>
              <input type="range" min="0" max="90" step="5" value={minScore}
                onChange={e => setMinScore(Number(e.target.value))} className="accent-indigo-500" />
            </div>
            <div className="input-group">
              <label className="input-label">Min Match %: <span className="text-teal-400 font-bold">{minMatch}%+</span></label>
              <input type="range" min="0" max="90" step="5" value={minMatch}
                onChange={e => setMinMatch(Number(e.target.value))} className="accent-teal-500" />
            </div>
            <div className="input-group">
              <label className="input-label">District</label>
              <select className="input text-sm" value={district} onChange={e => setDistrict(e.target.value)}>
                <option value="All">All Districts</option>
                {["Hyderabad", "Rangareddy", "Karimnagar", "Warangal", "Nizamabad", "Nalgonda", "Khammam"].map(d => <option key={d}>{d}</option>)}
              </select>
            </div>
            <div className="input-group">
              <label className="input-label">Degree</label>
              <select className="input text-sm" value={degree} onChange={e => setDegree(e.target.value)}>
                <option value="All">All Degrees</option>
                {["B.Tech", "B.Sc", "MCA", "MBA", "M.Tech"].map(d => <option key={d}>{d}</option>)}
              </select>
            </div>
          </div>
        )}
      </div>

      <div className={`grid gap-4 ${selected ? "grid-cols-1 xl:grid-cols-5" : "grid-cols-1 md:grid-cols-2 xl:grid-cols-3"}`}>
        {/* Candidate Cards */}
        <div className={`${selected ? "xl:col-span-3 grid grid-cols-1 md:grid-cols-2 gap-3" : "contents"}`}>
          {filtered.map(c => {
            const isShortlisted = shortlistedIds.has(c.id);
            const isSelected = selected?.id === c.id;
            return (
              <div key={c.id}
                className={`card p-4 cursor-pointer transition-all ${isSelected ? "border-indigo-500/40 bg-indigo-500/5" : ""}`}
                onClick={() => setSelected(s => s?.id === c.id ? null : c)}>
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-start gap-2.5">
                    <div className="w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0"
                      style={{ background: "linear-gradient(135deg, #4f52e7, #14b8a6)", color: "white" }}>
                      {c.name.split(" ").map(n => n[0]).join("").slice(0, 2)}
                    </div>
                    <div>
                      <div className="font-medium text-sm text-white">{c.name}</div>
                      <div className="text-[11px] text-slate-500">{c.degree} · {c.graduation_year}</div>
                      <div className="flex items-center gap-1 mt-0.5 text-[11px] text-slate-500">
                        <MapPin className="w-3 h-3" /> {c.district}
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={e => { e.stopPropagation(); toggleShortlist(c.id); }}
                    className={`transition-colors ${isShortlisted ? "text-amber-400" : "text-slate-600 hover:text-amber-400"}`}>
                    <Bookmark className="w-4 h-4" fill={isShortlisted ? "#f59e0b" : "none"} />
                  </button>
                </div>

                {/* Match Meter */}
                <div className="mb-3">
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-slate-500">AI Match</span>
                    <span className="font-bold" style={{ color: c.match_pct >= 80 ? "#14b8a6" : c.match_pct >= 65 ? "#6470f3" : "#f59e0b" }}>{c.match_pct}%</span>
                  </div>
                  <div className="progress-bar h-2">
                    <div className="progress-fill" style={{
                      width: `${c.match_pct}%`,
                      background: c.match_pct >= 80 ? "#14b8a6" : c.match_pct >= 65 ? "#6470f3" : "#f59e0b"
                    }} />
                  </div>
                </div>

                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-slate-400">Score:</span>
                    <span className="font-bold text-sm" style={{ color: c.score >= 70 ? "#14b8a6" : c.score >= 50 ? "#8195f8" : "#f59e0b" }}>{c.score}</span>
                    <span className={`badge text-[9px] ${CAT_BADGE[c.category]}`}>{c.category}</span>
                  </div>
                  <span className="text-xs text-slate-500">CGPA {c.cgpa}</span>
                </div>

                <div className="flex flex-wrap gap-1">
                  {c.skills.slice(0, 3).map(s => <span key={s} className="badge badge-gray text-[9px]">{s}</span>)}
                  {c.skills.length > 3 && <span className="badge badge-gray text-[9px]">+{c.skills.length - 3}</span>}
                </div>
              </div>
            );
          })}
        </div>

        {/* Candidate Detail */}
        {selected && (
          <div className="xl:col-span-2 card p-5 sticky top-20 animate-slide-up space-y-4 max-h-[700px] overflow-y-auto">
            <div className="flex items-center justify-between">
              <h2 className="font-semibold text-white text-sm">Candidate Profile</h2>
              <button onClick={() => setSelected(null)} className="text-slate-500 hover:text-white"><X className="w-4 h-4" /></button>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-14 h-14 rounded-full flex items-center justify-center text-sm font-bold"
                style={{ background: "linear-gradient(135deg, #4f52e7, #14b8a6)", color: "white" }}>
                {selected.name.split(" ").map(n => n[0]).join("").slice(0, 2)}
              </div>
              <div>
                <div className="font-bold text-white">{selected.name}</div>
                <div className="text-xs text-slate-400">{selected.tcid}</div>
                <div className="flex gap-1.5 mt-1">
                  <span className={`badge text-[10px] ${CAT_BADGE[selected.category]}`}>{selected.category}</span>
                  {selected.aadhaar_verified && <span className="badge badge-green text-[10px]">✓ Verified</span>}
                </div>
              </div>
            </div>

            {/* AI Match Ring */}
            <div className="p-4 rounded-xl border border-white/5 bg-white/2 flex items-center gap-4">
              <div className="relative flex-shrink-0">
                <svg width="70" height="70" className="rotate-[-90deg]">
                  <circle cx="35" cy="35" r="27" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="7" />
                  <circle cx="35" cy="35" r="27" fill="none"
                    stroke={selected.match_pct >= 80 ? "#14b8a6" : selected.match_pct >= 65 ? "#6470f3" : "#f59e0b"}
                    strokeWidth="7"
                    strokeDasharray={`${(selected.match_pct / 100) * 170} ${170 - (selected.match_pct / 100) * 170}`}
                    strokeLinecap="round" />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-sm font-bold text-white">{selected.match_pct}%</span>
                </div>
              </div>
              <div>
                <div className="text-xs text-slate-400">AI Job Match</div>
                <div className="text-sm text-white font-semibold mt-0.5">
                  {selected.match_pct >= 80 ? "Excellent Match" : selected.match_pct >= 65 ? "Good Match" : "Moderate Match"}
                </div>
                <div className="text-xs text-slate-500 mt-0.5">T-GEIP Score: {selected.score}/100</div>
              </div>
            </div>

            {/* Details */}
            <div className="space-y-2">
              {[
                { label: "Degree", value: selected.degree },
                { label: "Institution", value: selected.institution },
                { label: "CGPA", value: `${selected.cgpa}/10` },
                { label: "Graduation", value: selected.graduation_year },
                { label: "District", value: selected.district },
                { label: "Certifications", value: selected.certifications },
              ].map(f => (
                <div key={f.label} className="flex justify-between text-sm py-1.5 border-b border-white/4">
                  <span className="text-slate-500">{f.label}</span>
                  <span className="text-slate-200 font-medium">{f.value}</span>
                </div>
              ))}
            </div>

            <div>
              <div className="text-xs text-slate-500 mb-2">Skills</div>
              <div className="flex flex-wrap gap-1.5">
                {selected.skills.map(s => <span key={s} className="badge badge-brand text-[10px]">{s}</span>)}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => toggleShortlist(selected.id)}
                className={`btn btn-sm ${shortlistedIds.has(selected.id) ? "btn-secondary" : "btn-primary"}`}>
                <Bookmark className="w-3.5 h-3.5" />
                {shortlistedIds.has(selected.id) ? "Shortlisted ✓" : "Shortlist"}
              </button>
              <button className="btn btn-secondary btn-sm">
                <MessageSquare className="w-3.5 h-3.5" /> Contact
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
