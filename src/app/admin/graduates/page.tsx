"use client";

import { useState, useMemo } from "react";
import {
  Search, Filter, Download, Eye, ChevronRight, ChevronDown,
  Users, MapPin, GraduationCap, TrendingUp, CheckCircle2,
  AlertTriangle, XCircle, RefreshCw, SlidersHorizontal
} from "lucide-react";

// ── Mock data (production: paginated API call) ──────────────────
const GRADUATES_RAW = Array.from({ length: 60 }, (_, i) => {
  const districts = ["Hyderabad", "Rangareddy", "Karimnagar", "Warangal", "Nizamabad", "Nalgonda", "Mahbubnagar", "Adilabad", "Khammam", "Medak"];
  const degrees = ["B.Tech", "B.Sc", "B.Com", "MBA", "M.Tech", "B.A.", "B.Pharm", "Diploma"];
  const statuses = ["ACTIVE_JOB_SEEKER", "EMPLOYED", "BENEFIT_ELIGIBLE", "NEW_GRADUATE", "HIGHER_STUDIES"];
  const categories = ["HIGH", "MEDIUM", "LOW", "AT_RISK"];
  const institutions = ["Osmania University", "JNTU Hyderabad", "Kakatiya University", "OU College", "TSRJC", "NIT Warangal"];
  const r = Math.random();
  const score = Math.floor(30 + Math.random() * 70);
  return {
    id: `grad_${String(i + 1).padStart(3, "0")}`,
    tcid: `TG24${String(Math.floor(Math.random() * 999999999)).padStart(9, "0")}`,
    name: ["Ravi Kumar", "Priya Sharma", "Anitha Reddy", "Kiran Babu", "Swathi Nair", "Venkat Rao", "Divya Krishna", "Suresh Singh", "Lakshmi Devi", "Mohan Rao"][i % 10] + (i > 9 ? ` ${i}` : ""),
    district: districts[i % districts.length],
    degree: degrees[i % degrees.length],
    institution: institutions[i % institutions.length],
    graduation_year: 2023 + (i % 2),
    cgpa: parseFloat((5.5 + Math.random() * 4).toFixed(1)),
    score,
    category: score >= 70 ? "HIGH" : score >= 50 ? "MEDIUM" : score >= 30 ? "LOW" : "AT_RISK",
    status: statuses[i % statuses.length],
    aadhaar_verified: Math.random() > 0.1,
    benefit_active: Math.random() > 0.5,
    fraud_flag: Math.random() > 0.92,
    registered: `${String(Math.floor(Math.random() * 28) + 1).padStart(2, "0")} Jan 2024`,
  };
});

const DISTRICTS = ["All Districts", "Hyderabad", "Rangareddy", "Karimnagar", "Warangal", "Nizamabad", "Nalgonda", "Mahbubnagar", "Adilabad", "Khammam", "Medak"];
const STATUSES = ["All Status", "ACTIVE_JOB_SEEKER", "EMPLOYED", "BENEFIT_ELIGIBLE", "NEW_GRADUATE", "HIGHER_STUDIES"];
const CATEGORIES = ["All Categories", "HIGH", "MEDIUM", "LOW", "AT_RISK"];
const DEGREES = ["All Degrees", "B.Tech", "B.Sc", "B.Com", "MBA", "M.Tech", "B.A.", "B.Pharm", "Diploma"];

const STATUS_MAP: Record<string, string> = {
  ACTIVE_JOB_SEEKER: "badge-brand",
  EMPLOYED: "badge-green",
  BENEFIT_ELIGIBLE: "badge-yellow",
  NEW_GRADUATE: "badge-gray",
  HIGHER_STUDIES: "badge-teal",
};

const CAT_MAP: Record<string, string> = {
  HIGH: "badge-teal", MEDIUM: "badge-brand", LOW: "badge-yellow", AT_RISK: "badge-red",
};

export default function AdminGraduatesPage() {
  const [search, setSearch] = useState("");
  const [district, setDistrict] = useState("All Districts");
  const [status, setStatus] = useState("All Status");
  const [category, setCategory] = useState("All Categories");
  const [degree, setDegree] = useState("All Degrees");
  const [fraudOnly, setFraudOnly] = useState(false);
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState<typeof GRADUATES_RAW[0] | null>(null);
  const [sortBy, setSortBy] = useState<"score" | "name" | "registered">("score");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("desc");
  const PER_PAGE = 12;

  const filtered = useMemo(() => {
    let data = [...GRADUATES_RAW];
    if (search) data = data.filter(g => g.name.toLowerCase().includes(search.toLowerCase()) || g.tcid.includes(search) || g.institution.toLowerCase().includes(search.toLowerCase()));
    if (district !== "All Districts") data = data.filter(g => g.district === district);
    if (status !== "All Status") data = data.filter(g => g.status === status);
    if (category !== "All Categories") data = data.filter(g => g.category === category);
    if (degree !== "All Degrees") data = data.filter(g => g.degree === degree);
    if (fraudOnly) data = data.filter(g => g.fraud_flag);
    data.sort((a, b) => {
      let v = 0;
      if (sortBy === "score") v = a.score - b.score;
      else if (sortBy === "name") v = a.name.localeCompare(b.name);
      else v = a.registered.localeCompare(b.registered);
      return sortDir === "asc" ? v : -v;
    });
    return data;
  }, [search, district, status, category, degree, fraudOnly, sortBy, sortDir]);

  const paginated = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);
  const totalPages = Math.ceil(filtered.length / PER_PAGE);

  const toggleSort = (col: typeof sortBy) => {
    if (sortBy === col) setSortDir(d => d === "asc" ? "desc" : "asc");
    else { setSortBy(col); setSortDir("desc"); }
  };

  const SortIcon = ({ col }: { col: typeof sortBy }) => sortBy === col
    ? <ChevronDown className={`w-3 h-3 inline ml-1 transition-transform ${sortDir === "asc" ? "rotate-180" : ""}`} />
    : <ChevronDown className="w-3 h-3 inline ml-1 opacity-20" />;

  return (
    <div className="space-y-5 max-w-screen-2xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-xl font-bold text-white">Graduate Registry</h1>
          <p className="text-sm text-slate-400">
            {filtered.length.toLocaleString()} graduates · Page {page} of {totalPages}
          </p>
        </div>
        <div className="flex gap-2">
          <button className="btn btn-secondary btn-sm">
            <Download className="w-4 h-4" /> Export CSV
          </button>
          <button className="btn btn-primary btn-sm">
            <RefreshCw className="w-4 h-4" /> Sync EPFO
          </button>
        </div>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {[
          { label: "Total Registered", value: GRADUATES_RAW.length, color: "#6470f3" },
          { label: "Aadhaar Verified", value: GRADUATES_RAW.filter(g => g.aadhaar_verified).length, color: "#14b8a6" },
          { label: "On Benefits", value: GRADUATES_RAW.filter(g => g.benefit_active).length, color: "#f59e0b" },
          { label: "Employed", value: GRADUATES_RAW.filter(g => g.status === "EMPLOYED").length, color: "#22c55e" },
          { label: "Fraud Flags", value: GRADUATES_RAW.filter(g => g.fraud_flag).length, color: "#ef4444" },
        ].map((s, i) => (
          <div key={i} className="stat-card py-3 px-4">
            <div className="text-xl font-bold" style={{ color: s.color }}>{s.value}</div>
            <div className="text-xs text-slate-400 mt-0.5">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="card p-4 space-y-3">
        <div className="flex flex-wrap gap-3">
          <div className="relative flex-1 min-w-48">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input className="input pl-9 text-sm" placeholder="Search by name, TCID, institution..."
              value={search} onChange={e => { setSearch(e.target.value); setPage(1); }} />
          </div>
          <select className="input w-40 text-sm" value={district} onChange={e => { setDistrict(e.target.value); setPage(1); }}>
            {DISTRICTS.map(d => <option key={d}>{d}</option>)}
          </select>
          <select className="input w-44 text-sm" value={status} onChange={e => { setStatus(e.target.value); setPage(1); }}>
            {STATUSES.map(s => <option key={s}>{s}</option>)}
          </select>
          <select className="input w-40 text-sm" value={category} onChange={e => { setCategory(e.target.value); setPage(1); }}>
            {CATEGORIES.map(c => <option key={c}>{c}</option>)}
          </select>
          <select className="input w-36 text-sm" value={degree} onChange={e => { setDegree(e.target.value); setPage(1); }}>
            {DEGREES.map(d => <option key={d}>{d}</option>)}
          </select>
          <button
            onClick={() => setFraudOnly(f => !f)}
            className={`btn btn-sm ${fraudOnly ? "btn-danger" : "btn-ghost border border-white/10"}`}>
            <AlertTriangle className="w-3.5 h-3.5" /> Fraud Only
          </button>
        </div>
      </div>

      <div className={`grid gap-4 ${selected ? "grid-cols-1 xl:grid-cols-3" : "grid-cols-1"}`}>
        {/* Table */}
        <div className={`card overflow-hidden ${selected ? "xl:col-span-2" : ""}`}>
          <div className="overflow-x-auto">
            <table className="data-table">
              <thead>
                <tr>
                  <th>TCID</th>
                  <th className="cursor-pointer select-none" onClick={() => toggleSort("name")}>
                    Name <SortIcon col="name" />
                  </th>
                  <th>District</th>
                  <th>Degree</th>
                  <th className="cursor-pointer select-none" onClick={() => toggleSort("score")}>
                    Score <SortIcon col="score" />
                  </th>
                  <th>Category</th>
                  <th>Status</th>
                  <th>Verified</th>
                  <th>Fraud</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {paginated.map(g => (
                  <tr key={g.id}
                    className={selected?.id === g.id ? "bg-indigo-500/5" : ""}
                    style={{ cursor: "pointer" }}
                    onClick={() => setSelected(s => s?.id === g.id ? null : g)}>
                    <td className="font-mono text-xs text-slate-400">{g.tcid.slice(0, 12)}…</td>
                    <td>
                      <div className="font-medium text-white text-sm">{g.name}</div>
                      <div className="text-[10px] text-slate-500">{g.institution}</div>
                    </td>
                    <td className="text-sm">
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-slate-500" /> {g.district}
                      </span>
                    </td>
                    <td className="text-sm">{g.degree}</td>
                    <td>
                      <span className="font-bold text-sm" style={{
                        color: g.score >= 70 ? "#14b8a6" : g.score >= 50 ? "#8195f8" : g.score >= 30 ? "#f59e0b" : "#ef4444"
                      }}>{g.score}</span>
                    </td>
                    <td><span className={`badge text-[10px] ${CAT_MAP[g.category]}`}>{g.category}</span></td>
                    <td><span className={`badge text-[10px] ${STATUS_MAP[g.status] || "badge-gray"}`}>{g.status.replace(/_/g, " ")}</span></td>
                    <td>
                      {g.aadhaar_verified
                        ? <CheckCircle2 className="w-4 h-4 text-teal-400" />
                        : <XCircle className="w-4 h-4 text-red-400/50" />}
                    </td>
                    <td>
                      {g.fraud_flag && <AlertTriangle className="w-4 h-4 text-red-400" />}
                    </td>
                    <td>
                      <button className="btn btn-ghost btn-sm p-1.5">
                        <Eye className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="flex items-center justify-between px-4 py-3 border-t border-white/5">
            <span className="text-xs text-slate-500">
              Showing {(page - 1) * PER_PAGE + 1}–{Math.min(page * PER_PAGE, filtered.length)} of {filtered.length}
            </span>
            <div className="flex gap-1">
              <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}
                className="btn btn-ghost btn-sm px-2 disabled:opacity-30">←</button>
              {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                const pg = Math.max(1, Math.min(page - 2 + i, totalPages - 4 + i));
                return (
                  <button key={pg} onClick={() => setPage(pg)}
                    className={`btn btn-sm px-2.5 ${pg === page ? "btn-primary" : "btn-ghost"}`}>
                    {pg}
                  </button>
                );
              })}
              <button onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages}
                className="btn btn-ghost btn-sm px-2 disabled:opacity-30">→</button>
            </div>
          </div>
        </div>

        {/* Detail Panel */}
        {selected && (
          <div className="card p-5 space-y-4 sticky top-20 max-h-[700px] overflow-y-auto animate-slide-up">
            <div className="flex items-center justify-between">
              <h2 className="font-semibold text-white text-sm">Graduate Detail</h2>
              <button onClick={() => setSelected(null)} className="text-slate-500 hover:text-white">
                <XCircle className="w-4 h-4" />
              </button>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full flex items-center justify-center text-sm font-bold"
                style={{ background: "linear-gradient(135deg, #4f52e7, #14b8a6)", color: "white" }}>
                {selected.name.split(" ").map(n => n[0]).join("").slice(0, 2)}
              </div>
              <div>
                <div className="font-bold text-white">{selected.name}</div>
                <div className="text-xs text-slate-400">{selected.tcid}</div>
                <div className="flex gap-1.5 mt-1">
                  <span className={`badge text-[10px] ${CAT_MAP[selected.category]}`}>{selected.category}</span>
                  {selected.fraud_flag && <span className="badge badge-red text-[10px]">⚠ FRAUD FLAG</span>}
                </div>
              </div>
            </div>

            {/* Score Ring mini */}
            <div className="p-4 rounded-xl border border-white/5 bg-white/2 flex items-center justify-between">
              <div>
                <div className="text-xs text-slate-500">Employability Score</div>
                <div className="text-3xl font-bold mt-0.5" style={{
                  color: selected.score >= 70 ? "#14b8a6" : selected.score >= 50 ? "#8195f8" : "#f59e0b"
                }}>{selected.score}<span className="text-sm text-slate-500 ml-1">/100</span></div>
              </div>
              <div className="progress-bar w-24 h-24" style={{ height: "auto", background: "none" }}>
                <svg width="80" height="80" className="rotate-[-90deg]">
                  <circle cx="40" cy="40" r="30" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="8" />
                  <circle cx="40" cy="40" r="30" fill="none"
                    stroke={selected.score >= 70 ? "#14b8a6" : selected.score >= 50 ? "#8195f8" : "#f59e0b"}
                    strokeWidth="8"
                    strokeDasharray={`${(selected.score / 100) * 188} ${188 - (selected.score / 100) * 188}`}
                    strokeLinecap="round" />
                </svg>
              </div>
            </div>

            <div className="space-y-2">
              {[
                { label: "Degree", value: `${selected.degree} · ${selected.graduation_year}` },
                { label: "Institution", value: selected.institution },
                { label: "CGPA", value: `${selected.cgpa}/10` },
                { label: "District", value: selected.district },
                { label: "Status", value: selected.status.replace(/_/g, " ") },
                { label: "Aadhaar", value: selected.aadhaar_verified ? "✓ Verified" : "✗ Pending" },
                { label: "Benefits", value: selected.benefit_active ? "Active" : "Inactive" },
                { label: "Registered", value: selected.registered },
              ].map(f => (
                <div key={f.label} className="flex justify-between py-1.5 border-b border-white/4 text-sm">
                  <span className="text-slate-500">{f.label}</span>
                  <span className="text-slate-200 font-medium">{f.value}</span>
                </div>
              ))}
            </div>

            <div className="flex gap-2">
              <button className="btn btn-primary btn-sm flex-1">View Full Profile</button>
              {selected.fraud_flag && (
                <button className="btn btn-danger btn-sm">Investigate</button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
