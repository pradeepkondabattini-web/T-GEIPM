"use client";
import { BookOpen, Clock, Star, Play, ChevronRight, Award } from "lucide-react";

const COURSES = [
  { id: "c1", title: "Complete Python Bootcamp", provider: "NASSCOM FutureSkills", duration: "40 hrs", level: "Beginner", rating: 4.8, enrolled: 12400, price: "FREE", category: "Programming", skills: ["Python", "OOP", "Data Structures"], enrolled_by_user: true, progress: 45 },
  { id: "c2", title: "AWS Cloud Practitioner Prep", provider: "Amazon (via NSDC)", duration: "25 hrs", level: "Beginner", rating: 4.9, enrolled: 8200, price: "FREE", category: "Cloud", skills: ["AWS", "Cloud Computing", "S3", "EC2"], enrolled_by_user: false, progress: 0 },
  { id: "c3", title: "Full Stack Web Development", provider: "IIT Hyderabad (NPTEL)", duration: "60 hrs", level: "Intermediate", rating: 4.7, enrolled: 9800, price: "FREE", category: "Web Dev", skills: ["React.js", "Node.js", "MongoDB"], enrolled_by_user: true, progress: 72 },
  { id: "c4", title: "English Communication for Professionals", provider: "British Council", duration: "20 hrs", level: "Beginner", rating: 4.6, enrolled: 22000, price: "FREE", category: "Soft Skills", skills: ["Communication", "Presentation", "Writing"], enrolled_by_user: false, progress: 0 },
  { id: "c5", title: "Data Analysis with SQL & Excel", provider: "APSSDC", duration: "30 hrs", level: "Beginner", rating: 4.5, enrolled: 15600, price: "FREE", category: "Data", skills: ["SQL", "Excel", "Data Visualization"], enrolled_by_user: false, progress: 0 },
  { id: "c6", title: "Machine Learning Fundamentals", provider: "Google (via Coursera)", duration: "50 hrs", level: "Intermediate", rating: 4.8, enrolled: 6700, price: "FREE", category: "AI/ML", skills: ["Python", "ML", "Scikit-learn"], enrolled_by_user: false, progress: 0 },
];

const CATEGORIES = ["All", "Programming", "Cloud", "Web Dev", "Data", "AI/ML", "Soft Skills"];

import { useState } from "react";

export default function CoursesPage() {
  const [cat, setCat] = useState("All");
  const [enrolled, setEnrolled] = useState(new Set(COURSES.filter(c => c.enrolled_by_user).map(c => c.id)));
  const filtered = COURSES.filter(c => cat === "All" || c.category === cat);

  return (
    <div className="max-w-6xl mx-auto space-y-5">
      <div>
        <h1 className="text-xl font-bold text-white">Skill Development</h1>
        <p className="text-sm text-slate-400">Government-curated free courses to boost your employability score</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: "Enrolled Courses", value: enrolled.size, color: "#6470f3" },
          { label: "Completed", value: "1", color: "#14b8a6" },
          { label: "Certificates Earned", value: "1", color: "#f59e0b" },
        ].map((s, i) => (
          <div key={i} className="stat-card text-center p-4">
            <div className="text-2xl font-bold" style={{ color: s.color }}>{s.value}</div>
            <div className="text-xs text-slate-400 mt-1">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Categories */}
      <div className="tab-list flex-wrap">
        {CATEGORIES.map(c => (
          <button key={c} className={`tab-item text-[11px] ${cat === c ? "active" : ""}`} onClick={() => setCat(c)}>{c}</button>
        ))}
      </div>

      {/* Course Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filtered.map(course => {
          const isEnrolled = enrolled.has(course.id);
          return (
            <div key={course.id} className="card p-5 flex flex-col">
              <div className="flex items-start justify-between mb-3">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: "rgba(100,112,243,0.15)" }}>
                  <BookOpen className="w-5 h-5 text-indigo-400" />
                </div>
                <span className="badge badge-green text-[10px]">{course.price}</span>
              </div>
              <div className="font-semibold text-white text-sm mb-1">{course.title}</div>
              <div className="text-xs text-slate-400 mb-2">{course.provider}</div>
              <div className="flex flex-wrap gap-1.5 mb-3">
                {course.skills.map(s => <span key={s} className="badge badge-brand text-[9px]">{s}</span>)}
              </div>
              <div className="flex items-center gap-4 text-xs text-slate-500 mb-3">
                <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {course.duration}</span>
                <span className="flex items-center gap-1"><Star className="w-3 h-3 text-amber-400" /> {course.rating}</span>
                <span>{course.level}</span>
              </div>
              {isEnrolled && course.progress > 0 && (
                <div className="mb-3">
                  <div className="flex justify-between text-[10px] text-slate-400 mb-1">
                    <span>Progress</span><span>{course.progress}%</span>
                  </div>
                  <div className="progress-bar h-1.5">
                    <div className="progress-fill" style={{ width: `${course.progress}%` }} />
                  </div>
                </div>
              )}
              <button
                onClick={() => setEnrolled(s => { const n = new Set(s); n.has(course.id) ? n.delete(course.id) : n.add(course.id); return n; })}
                className={`btn mt-auto w-full ${isEnrolled ? "btn-secondary" : "btn-primary"}`}>
                {isEnrolled ? <><Play className="w-3.5 h-3.5" /> Continue Learning</> : <><ChevronRight className="w-3.5 h-3.5" /> Enroll Free</>}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
