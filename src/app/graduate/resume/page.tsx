"use client";

import { useState } from "react";
import { Download, Eye, Share2, FileText, User, Briefcase, Award, BookOpen, Phone, Mail, MapPin, Globe, Plus, Edit3, CheckCircle2 } from "lucide-react";

const RESUME_DATA = {
  name: "Ravi Kumar",
  title: "B.Tech Computer Science Graduate",
  email: "ravi.kumar@email.com",
  phone: "+91 9876543210",
  location: "Hyderabad, Telangana",
  linkedin: "linkedin.com/in/ravikumar",
  tcid: "TG24738291847",
  summary: "Motivated Computer Science graduate from Osmania University with hands-on experience in Python, JavaScript, and SQL. Passionate about building scalable software solutions. Seeking entry-level software development opportunities in Hyderabad.",
  education: [
    { degree: "B.Tech – Computer Science & Engineering", institution: "Osmania University", year: "2020 – 2024", score: "CGPA: 7.8/10", location: "Hyderabad" },
    { degree: "Intermediate (MPC)", institution: "Narayana Junior College", year: "2018 – 2020", score: "95.2%", location: "Hyderabad" },
  ],
  experience: [
    { role: "Software Intern", company: "Tech Mahindra", duration: "Jun – Aug 2023", desc: "Developed REST APIs using Python Flask; improved query performance by 30%." },
    { role: "Web Development Intern", company: "StartupHub Hyderabad", duration: "Dec 2022 – Feb 2023", desc: "Built React.js frontend components; collaborated with 3-member agile team." },
  ],
  skills: { technical: ["Python", "JavaScript", "React.js", "SQL", "Node.js", "Git", "REST API", "PostgreSQL"], soft: ["Communication", "Teamwork", "Problem Solving", "Time Management"] },
  certifications: [
    { name: "Google Python Professional Certificate", provider: "Google / Coursera", year: "2023" },
    { name: "AWS Cloud Practitioner (CLF-C02)", provider: "Amazon Web Services", year: "2023" },
  ],
  projects: [
    { name: "Student Fee Management System", tech: "Python, Django, PostgreSQL", desc: "Web application for college fee tracking with admin dashboard and automated receipts." },
    { name: "Job Portal Scraper", tech: "Python, BeautifulSoup, SQLite", desc: "Automated scraper that aggregates fresher job listings from 10+ portals daily." },
  ],
};

const TEMPLATES = [
  { id: "modern", name: "Modern Dark", preview: "bg-gradient-to-br from-indigo-900 to-slate-900" },
  { id: "classic", name: "Classic White", preview: "bg-white" },
  { id: "minimal", name: "Minimal Clean", preview: "bg-slate-50" },
];

export default function ResumeBuilderPage() {
  const [template, setTemplate] = useState("modern");
  const [activeTab, setActiveTab] = useState<"preview" | "edit">("preview");
  const [downloaded, setDownloaded] = useState(false);

  const handleDownload = () => {
    setDownloaded(true);
    setTimeout(() => setDownloaded(false), 3000);
  };

  return (
    <div className="max-w-7xl mx-auto space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-white">Resume Builder</h1>
          <p className="text-sm text-slate-400">Auto-generated from your T-GEIP profile · TCID: {RESUME_DATA.tcid}</p>
        </div>
        <div className="flex gap-3">
          <button className="btn btn-secondary">
            <Share2 className="w-4 h-4" /> Share Link
          </button>
          <button onClick={handleDownload} className="btn btn-primary">
            {downloaded ? <><CheckCircle2 className="w-4 h-4" /> Downloaded!</> : <><Download className="w-4 h-4" /> Download PDF</>}
          </button>
        </div>
      </div>

      {/* Templates */}
      <div className="card p-4">
        <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">Choose Template</div>
        <div className="flex gap-3">
          {TEMPLATES.map(t => (
            <button key={t.id} onClick={() => setTemplate(t.id)}
              className={`flex flex-col items-center gap-2 p-2 rounded-xl border-2 transition-all ${template === t.id ? "border-indigo-500" : "border-white/8 hover:border-indigo-500/30"}`}>
              <div className={`w-20 h-14 rounded-lg ${t.preview} border border-white/10`} />
              <span className="text-[11px] text-slate-300">{t.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Tab Switch */}
      <div className="tab-list w-48">
        <button className={`tab-item ${activeTab === "preview" ? "active" : ""}`} onClick={() => setActiveTab("preview")}>
          <Eye className="w-3.5 h-3.5 inline mr-1" /> Preview
        </button>
        <button className={`tab-item ${activeTab === "edit" ? "active" : ""}`} onClick={() => setActiveTab("edit")}>
          <Edit3 className="w-3.5 h-3.5 inline mr-1" /> Edit
        </button>
      </div>

      {activeTab === "preview" ? (
        /* RESUME PREVIEW */
        <div className="card overflow-hidden">
          <div className={`${template === "modern" ? "bg-gradient-to-r from-indigo-900 to-slate-900" : "bg-slate-800"} p-8`}>
            <div className="flex items-start justify-between">
              <div>
                <h1 className="text-3xl font-bold text-white">{RESUME_DATA.name}</h1>
                <p className="text-indigo-300 text-sm mt-1">{RESUME_DATA.title}</p>
                <div className="flex flex-wrap gap-4 mt-3 text-sm text-slate-300">
                  <span className="flex items-center gap-1"><Mail className="w-3.5 h-3.5" /> {RESUME_DATA.email}</span>
                  <span className="flex items-center gap-1"><Phone className="w-3.5 h-3.5" /> {RESUME_DATA.phone}</span>
                  <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" /> {RESUME_DATA.location}</span>
                  <span className="flex items-center gap-1"><Globe className="w-3.5 h-3.5" /> {RESUME_DATA.linkedin}</span>
                </div>
              </div>
              <div className="text-right">
                <div className="text-xs text-indigo-300 font-semibold">T-GEIP Verified</div>
                <div className="text-xs text-slate-400 mt-0.5">TCID: {RESUME_DATA.tcid}</div>
                <div className="mt-2 px-2 py-0.5 rounded bg-teal-500/20 text-teal-300 text-xs font-semibold inline-block">Score: 72/100</div>
              </div>
            </div>
          </div>

          <div className="p-8 bg-slate-900 space-y-6">
            {/* Summary */}
            <Section icon={<User className="w-4 h-4" />} title="Professional Summary">
              <p className="text-sm text-slate-300 leading-relaxed">{RESUME_DATA.summary}</p>
            </Section>

            {/* Skills */}
            <Section icon={<Award className="w-4 h-4" />} title="Skills">
              <div className="space-y-2">
                <div>
                  <div className="text-xs text-slate-500 mb-1.5">Technical Skills</div>
                  <div className="flex flex-wrap gap-2">
                    {RESUME_DATA.skills.technical.map(s => (
                      <span key={s} className="badge badge-brand">{s}</span>
                    ))}
                  </div>
                </div>
                <div>
                  <div className="text-xs text-slate-500 mb-1.5">Soft Skills</div>
                  <div className="flex flex-wrap gap-2">
                    {RESUME_DATA.skills.soft.map(s => (
                      <span key={s} className="badge badge-gray">{s}</span>
                    ))}
                  </div>
                </div>
              </div>
            </Section>

            {/* Education */}
            <Section icon={<BookOpen className="w-4 h-4" />} title="Education">
              <div className="space-y-3">
                {RESUME_DATA.education.map((e, i) => (
                  <div key={i} className="flex justify-between p-3 rounded-lg bg-white/3 border border-white/5">
                    <div>
                      <div className="font-semibold text-sm text-white">{e.degree}</div>
                      <div className="text-xs text-slate-400">{e.institution} · {e.location}</div>
                    </div>
                    <div className="text-right text-xs">
                      <div className="text-slate-300">{e.year}</div>
                      <div className="text-teal-400 font-semibold mt-0.5">{e.score}</div>
                    </div>
                  </div>
                ))}
              </div>
            </Section>

            {/* Experience */}
            <Section icon={<Briefcase className="w-4 h-4" />} title="Internship Experience">
              <div className="space-y-3">
                {RESUME_DATA.experience.map((e, i) => (
                  <div key={i} className="p-3 rounded-lg bg-white/3 border border-white/5">
                    <div className="flex justify-between mb-1">
                      <div className="font-semibold text-sm text-white">{e.role} — {e.company}</div>
                      <div className="text-xs text-slate-400">{e.duration}</div>
                    </div>
                    <p className="text-xs text-slate-400 leading-relaxed">{e.desc}</p>
                  </div>
                ))}
              </div>
            </Section>

            {/* Certifications */}
            <Section icon={<Award className="w-4 h-4" />} title="Certifications">
              <div className="space-y-2">
                {RESUME_DATA.certifications.map((c, i) => (
                  <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-white/3 border border-white/5">
                    <div>
                      <div className="text-sm font-medium text-white">{c.name}</div>
                      <div className="text-xs text-slate-400">{c.provider}</div>
                    </div>
                    <span className="badge badge-teal text-[10px]">{c.year}</span>
                  </div>
                ))}
              </div>
            </Section>

            {/* Projects */}
            <Section icon={<FileText className="w-4 h-4" />} title="Projects">
              <div className="space-y-3">
                {RESUME_DATA.projects.map((p, i) => (
                  <div key={i} className="p-3 rounded-lg bg-white/3 border border-white/5">
                    <div className="flex items-center gap-2 mb-1">
                      <div className="font-semibold text-sm text-white">{p.name}</div>
                      <span className="badge badge-gray text-[9px]">{p.tech}</span>
                    </div>
                    <p className="text-xs text-slate-400">{p.desc}</p>
                  </div>
                ))}
              </div>
            </Section>
          </div>
        </div>
      ) : (
        /* EDIT TAB */
        <div className="card p-6 space-y-6">
          <div className="flex items-center gap-2 text-sm text-indigo-300 bg-indigo-500/10 border border-indigo-500/20 rounded-xl p-3">
            <CheckCircle2 className="w-4 h-4" />
            Your resume is auto-populated from your T-GEIP profile. Edit your profile to update resume details.
          </div>
          <div className="space-y-4">
            {[
              { label: "Full Name", value: RESUME_DATA.name },
              { label: "Professional Title", value: RESUME_DATA.title },
              { label: "Email", value: RESUME_DATA.email },
              { label: "Phone", value: RESUME_DATA.phone },
              { label: "Location", value: RESUME_DATA.location },
              { label: "LinkedIn URL", value: RESUME_DATA.linkedin },
            ].map(f => (
              <div key={f.label} className="input-group">
                <label className="input-label">{f.label}</label>
                <input className="input" defaultValue={f.value} />
              </div>
            ))}
            <div className="input-group">
              <label className="input-label">Professional Summary</label>
              <textarea className="input min-h-[80px] resize-none" defaultValue={RESUME_DATA.summary} />
            </div>
          </div>
          <button className="btn btn-primary">Save Changes</button>
        </div>
      )}
    </div>
  );
}

function Section({ icon, title, children }: { icon: React.ReactNode; title: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="flex items-center gap-2 mb-3">
        <div className="text-indigo-400">{icon}</div>
        <h3 className="font-semibold text-white text-sm uppercase tracking-wider">{title}</h3>
        <div className="flex-1 h-px bg-white/5" />
      </div>
      {children}
    </div>
  );
}
