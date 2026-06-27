"use client";

import Link from "next/link";
import { useState } from "react";
import {
  GraduationCap, Briefcase, Building2, Shield, TrendingUp,
  ChevronRight, MapPin, Users, Award, CheckCircle2, ArrowRight,
  BookOpen, CreditCard, BarChart3, Menu, X, Phone, Mail, Globe,
  FileText, Landmark, Star
} from "lucide-react";

// ── Government-style header ──────────────────────────────────

function GovHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header style={{ boxShadow: "0 2px 8px rgba(0,0,0,0.08)", position: "sticky", top: 0, zIndex: 100 }}>
      {/* Identity strip */}
      <div className="gov-identity-strip">
        <span>🏛️ Government of Telangana — Official Platform</span>
        <div className="flex items-center gap-4" style={{ fontSize: "0.7rem" }}>
          <span>తెలుగులో చూడండి</span>
          <span>|</span>
          <span>Screen Reader Access</span>
          <span>|</span>
          <span>Sitemap</span>
        </div>
      </div>

      {/* Main header */}
      <div style={{ background: "#ffffff", borderBottom: "3px solid #0d1b6e" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0.625rem 1.25rem", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          {/* Logo block */}
          <div className="flex items-center gap-4">
            {/* Telangana emblem placeholder */}
            <div style={{
              width: 56, height: 56, borderRadius: "50%",
              background: "linear-gradient(135deg, #0d1b6e, #2e7d32)",
              display: "flex", alignItems: "center", justifyContent: "center",
              border: "2px solid #f9a825", flexShrink: 0
            }}>
              <span style={{ color: "white", fontWeight: 800, fontSize: "1.1rem", fontFamily: "'Teko', sans-serif" }}>TS</span>
            </div>
            <div>
              <div style={{ fontFamily: "'Teko', sans-serif", fontWeight: 700, fontSize: "1.4rem", color: "#0d1b6e", lineHeight: 1.1 }}>
                T-GEIP
              </div>
              <div style={{ fontSize: "0.68rem", fontWeight: 600, color: "#2e7d32", textTransform: "uppercase", letterSpacing: "0.05em" }}>
                Telangana Graduate Employability & Income Protection
              </div>
              <div style={{ fontSize: "0.62rem", color: "#6c757d", marginTop: "1px" }}>
                Department of Employment & Training, Govt. of Telangana
              </div>
            </div>
          </div>

          {/* Nav links — desktop */}
          <nav className="hidden lg:flex items-center gap-1">
            {["Home", "About", "Services", "Employers", "Institutions", "Contact"].map((item, i) => (
              <a key={item} href={item === "Home" ? "/" : "#"}
                style={{
                  padding: "0.375rem 0.75rem", fontSize: "0.825rem", fontWeight: 600,
                  color: i === 2 ? "#e65100" : "#0d1b6e",
                  textDecoration: "none", borderRadius: "2px", transition: "all 0.15s"
                }}
                onMouseEnter={e => { (e.target as HTMLElement).style.color = "#2e7d32"; }}
                onMouseLeave={e => { (e.target as HTMLElement).style.color = i === 2 ? "#e65100" : "#0d1b6e"; }}>
                {item}
              </a>
            ))}
            <Link href="/auth/register" style={{
              marginLeft: "0.5rem", padding: "0.45rem 1rem",
              background: "#0d1b6e", color: "white", borderRadius: "3px",
              fontSize: "0.8rem", fontWeight: 700, textDecoration: "none",
              border: "none", letterSpacing: "0.02em"
            }}>
              Register Now
            </Link>
          </nav>

          <button className="lg:hidden p-2" onClick={() => setMobileOpen(o => !o)} style={{ color: "#0d1b6e" }}>
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Green nav bar (mimics telangana.gov.in sub-nav) */}
      <div style={{ background: "#2e7d32", padding: "0", display: "flex", overflowX: "auto" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto", display: "flex", alignItems: "center", width: "100%", padding: "0 1.25rem" }}>
          {[
            { label: "Graduate Portal", href: "/graduate/dashboard" },
            { label: "Employer Portal", href: "/employer/dashboard" },
            { label: "Institution Portal", href: "/institution/dashboard" },
            { label: "Insurance Portal", href: "/insurance/dashboard" },
            { label: "Admin Portal", href: "/admin/dashboard" },
            { label: "Check Status", href: "#" },
          ].map((item, i) => (
            <Link key={item.label} href={item.href}
              style={{
                padding: "0.45rem 1rem", fontSize: "0.775rem", fontWeight: 600,
                color: "rgba(255,255,255,0.92)", textDecoration: "none",
                borderRight: "1px solid rgba(255,255,255,0.15)",
                whiteSpace: "nowrap", transition: "background 0.15s",
                display: "block"
              }}
              onMouseEnter={e => { (e.target as HTMLElement).style.background = "rgba(0,0,0,0.15)"; }}
              onMouseLeave={e => { (e.target as HTMLElement).style.background = "transparent"; }}>
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </header>
  );
}

// ── Hero Section ─────────────────────────────────────────────
function HeroSection() {
  return (
    <section style={{ background: "linear-gradient(135deg, #0d1b6e 0%, #1a2f9c 50%, #0d1b6e 100%)", color: "white", padding: "4rem 1.25rem", position: "relative", overflow: "hidden" }}>
      {/* Decorative pattern */}
      <div style={{ position: "absolute", inset: 0, opacity: 0.04, backgroundImage: "repeating-linear-gradient(45deg, white 0, white 1px, transparent 0, transparent 50%)", backgroundSize: "20px 20px" }} />

      {/* Saffron stripe */}
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: "5px", background: "linear-gradient(90deg, #e65100, #f9a825, #2e7d32)" }} />

      <div style={{ maxWidth: "1280px", margin: "0 auto", position: "relative" }}>
        <div className="grid" style={{ gridTemplateColumns: "1fr 1fr", gap: "3rem", alignItems: "center" }}>
          <div className="animate-fade-in" style={{ gridColumn: "1 / -1" }}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", background: "rgba(249,168,37,0.15)", border: "1px solid rgba(249,168,37,0.3)", borderRadius: "2px", padding: "0.25rem 0.75rem", marginBottom: "1rem" }}>
              <span style={{ color: "#f9a825", fontWeight: 700, fontSize: "0.75rem", letterSpacing: "0.06em" }}>GOVERNMENT OF TELANGANA · OFFICIAL PROGRAM</span>
            </div>

            <h1 style={{ fontFamily: "'Teko', 'Noto Sans', sans-serif", fontSize: "clamp(2rem, 5vw, 3.25rem)", fontWeight: 700, lineHeight: 1.1, marginBottom: "1rem", letterSpacing: "0.02em" }}>
              Telangana Graduate<br />
              <span style={{ color: "#f9a825" }}>Employability &amp; Income</span><br />
              Protection Platform
            </h1>

            <p style={{ fontSize: "1rem", opacity: 0.88, lineHeight: 1.7, marginBottom: "1.5rem", maxWidth: "560px" }}>
              An integrated government platform connecting Telangana's graduates to employment opportunities, skill development, income support benefits, and workforce intelligence — all under one roof.
            </p>

            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", marginBottom: "2.5rem" }}>
              <Link href="/auth/register" style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", background: "#e65100", color: "white", padding: "0.75rem 1.5rem", borderRadius: "3px", fontWeight: 700, textDecoration: "none", fontSize: "0.9rem", letterSpacing: "0.02em" }}>
                Register as Graduate <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href="/auth/login" style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", background: "rgba(255,255,255,0.12)", color: "white", padding: "0.75rem 1.5rem", borderRadius: "3px", fontWeight: 600, textDecoration: "none", fontSize: "0.9rem", border: "1px solid rgba(255,255,255,0.25)" }}>
                Login to Portal
              </Link>
            </div>

            {/* Live Stats */}
            <div style={{ display: "flex", gap: "2.5rem", flexWrap: "wrap" }}>
              {[
                { value: "4.24L+", label: "Graduates Registered" },
                { value: "1.82L+", label: "Jobs Placed" },
                { value: "₹298Cr+", label: "Benefits Disbursed" },
                { value: "33", label: "Districts Covered" },
              ].map(stat => (
                <div key={stat.label}>
                  <div style={{ fontFamily: "'Teko', sans-serif", fontSize: "1.75rem", fontWeight: 700, color: "#f9a825", lineHeight: 1 }}>{stat.value}</div>
                  <div style={{ fontSize: "0.72rem", opacity: 0.75, marginTop: "0.125rem" }}>{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ── Portal Access Cards ──────────────────────────────────────
const PORTALS = [
  {
    href: "/graduate/dashboard",
    icon: GraduationCap,
    title: "Graduate Portal",
    desc: "Register, assess your skills, get matched to jobs, and receive monthly income support.",
    color: "#0d1b6e",
    bg: "#e8eaf6",
    border: "#9fa8da",
    badge: "For Graduates",
  },
  {
    href: "/employer/dashboard",
    icon: Briefcase,
    title: "Employer Portal",
    desc: "Post jobs, search verified graduates by skill and district, and streamline hiring.",
    color: "#2e7d32",
    bg: "#e8f5e9",
    border: "#a5d6a7",
    badge: "For Employers",
  },
  {
    href: "/institution/dashboard",
    icon: Building2,
    title: "Institution Portal",
    desc: "Upload placement data, track student employment, and submit verification reports.",
    color: "#1565c0",
    bg: "#e3f2fd",
    border: "#90caf9",
    badge: "For Colleges",
  },
  {
    href: "/insurance/dashboard",
    icon: Shield,
    title: "Insurance Portal",
    desc: "Manage income protection policies, review claims, and track benefit payments.",
    color: "#6a1b9a",
    bg: "#f3e5f5",
    border: "#ce93d8",
    badge: "For Insurers",
  },
];

function PortalSection() {
  return (
    <section style={{ background: "#ffffff", padding: "3rem 1.25rem", borderBottom: "1px solid #dee2e6" }}>
      <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
        {/* Section banner */}
        <div className="section-banner" style={{ marginBottom: "1.5rem", borderRadius: "3px" }}>
          🏛️ Portal Access — Select Your Role
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "1.25rem" }}>
          {PORTALS.map(portal => {
            const Icon = portal.icon;
            return (
              <Link key={portal.href} href={portal.href} style={{ textDecoration: "none" }}>
                <div style={{
                  background: "#ffffff", border: `1px solid ${portal.border}`,
                  borderRadius: "4px", padding: "1.5rem",
                  transition: "all 0.2s ease", height: "100%",
                  borderTop: `3px solid ${portal.color}`
                }}
                  onMouseEnter={e => {
                    (e.currentTarget as HTMLElement).style.boxShadow = "0 6px 20px rgba(0,0,0,0.12)";
                    (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)";
                  }}
                  onMouseLeave={e => {
                    (e.currentTarget as HTMLElement).style.boxShadow = "none";
                    (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
                  }}>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "1rem" }}>
                    <div style={{ width: 44, height: 44, borderRadius: "4px", background: portal.bg, display: "flex", alignItems: "center", justifyContent: "center", border: `1px solid ${portal.border}` }}>
                      <Icon style={{ width: 22, height: 22, color: portal.color }} />
                    </div>
                    <span style={{ fontSize: "0.7rem", fontWeight: 700, color: portal.color, background: portal.bg, border: `1px solid ${portal.border}`, padding: "0.15rem 0.5rem", borderRadius: "2px", textTransform: "uppercase", letterSpacing: "0.04em" }}>{portal.badge}</span>
                  </div>
                  <h3 style={{ fontSize: "1rem", fontWeight: 700, color: "#1a1a2e", marginBottom: "0.5rem", fontFamily: "'Noto Sans', sans-serif" }}>{portal.title}</h3>
                  <p style={{ fontSize: "0.825rem", color: "#495057", lineHeight: 1.6 }}>{portal.desc}</p>
                  <div style={{ marginTop: "1rem", display: "flex", alignItems: "center", gap: "0.25rem", color: portal.color, fontSize: "0.8rem", fontWeight: 600 }}>
                    Access Portal <ChevronRight style={{ width: 14, height: 14 }} />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ── Program Features ─────────────────────────────────────────
const FEATURES = [
  { icon: Award, color: "#0d1b6e", bg: "#e8eaf6", title: "Employability Score", desc: "100-point AI score based on academics, skills, assessments, and profile completeness." },
  { icon: Briefcase, color: "#2e7d32", bg: "#e8f5e9", title: "AI Job Matching", desc: "Automated job-graduate matching using skills, district, degree, and salary preferences." },
  { icon: CreditCard, color: "#e65100", bg: "#fff3e0", title: "Income Protection", desc: "₹3,000/month benefit for eligible job-seeking graduates — directly to bank accounts." },
  { icon: BookOpen, color: "#1565c0", bg: "#e3f2fd", title: "Free Skill Courses", desc: "300+ government-curated courses in IT, Healthcare, Finance, and Soft Skills — all free." },
  { icon: BarChart3, color: "#6a1b9a", bg: "#f3e5f5", title: "Workforce Analytics", desc: "Real-time district × industry demand forecasts to guide policy and training decisions." },
  { icon: Shield, color: "#00695c", bg: "#e0f2f1", title: "Fraud Protection", desc: "Aadhaar-based verification, EPFO cross-checking, and AI fraud detection engine." },
];

function FeaturesSection() {
  return (
    <section style={{ padding: "3rem 1.25rem", background: "var(--color-surface-50)" }}>
      <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
        <div className="section-banner" style={{ marginBottom: "1.5rem", borderRadius: "3px" }}>
          ⚙️ Platform Features
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "1rem" }}>
          {FEATURES.map(f => {
            const Icon = f.icon;
            return (
              <div key={f.title} style={{ background: "#ffffff", border: "1px solid #dee2e6", borderRadius: "4px", padding: "1.25rem", borderLeft: `4px solid ${f.color}` }}>
                <div style={{ width: 38, height: 38, borderRadius: "4px", background: f.bg, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "0.875rem" }}>
                  <Icon style={{ width: 18, height: 18, color: f.color }} />
                </div>
                <h3 style={{ fontWeight: 700, color: "#1a1a2e", marginBottom: "0.375rem", fontSize: "0.9rem" }}>{f.title}</h3>
                <p style={{ fontSize: "0.8rem", color: "#495057", lineHeight: 1.65 }}>{f.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ── How It Works ─────────────────────────────────────────────
const STEPS = [
  { n: "01", title: "Register & Verify", desc: "Complete 4-step registration with Aadhaar OTP verification and education details.", color: "#0d1b6e" },
  { n: "02", title: "Get Assessed", desc: "Take domain knowledge assessments to boost your employability score.", color: "#2e7d32" },
  { n: "03", title: "Get Matched", desc: "AI engine matches you with relevant job openings based on your profile.", color: "#e65100" },
  { n: "04", title: "Get Hired or Benefit", desc: "Accept a job offer OR receive ₹3,000/month income support while you search.", color: "#f9a825" },
];

function HowItWorksSection() {
  return (
    <section style={{ background: "#ffffff", padding: "3rem 1.25rem", borderTop: "1px solid #dee2e6", borderBottom: "1px solid #dee2e6" }}>
      <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
        <div className="section-banner" style={{ marginBottom: "1.5rem", borderRadius: "3px" }}>
          📋 How T-GEIP Works
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "1.25rem" }}>
          {STEPS.map((step, i) => (
            <div key={step.n} style={{ position: "relative" }}>
              {i < STEPS.length - 1 && (
                <div style={{ position: "absolute", right: "-0.625rem", top: "1.5rem", zIndex: 1, fontSize: "1.25rem", color: "#dee2e6", display: "none" }}>→</div>
              )}
              <div style={{ background: "#f8f9fa", border: "1px solid #dee2e6", borderRadius: "4px", padding: "1.25rem", borderTop: `4px solid ${step.color}` }}>
                <div style={{ fontFamily: "'Teko', sans-serif", fontSize: "2.5rem", fontWeight: 700, color: step.color, lineHeight: 1, marginBottom: "0.5rem", opacity: 0.9 }}>{step.n}</div>
                <h3 style={{ fontWeight: 700, color: "#1a1a2e", marginBottom: "0.375rem", fontSize: "0.9rem" }}>{step.title}</h3>
                <p style={{ fontSize: "0.8rem", color: "#495057", lineHeight: 1.65 }}>{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Statistics Banner ─────────────────────────────────────────
function StatsBanner() {
  return (
    <section style={{ background: "linear-gradient(90deg, #0d1b6e 0%, #1a2f9c 100%)", color: "white", padding: "2.5rem 1.25rem" }}>
      <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: "2rem", textAlign: "center" }}>
          {[
            { val: "4,24,810", label: "Graduates Registered", icon: "🎓" },
            { val: "1,82,340", label: "Successfully Employed", icon: "💼" },
            { val: "98,210", label: "Active Beneficiaries", icon: "💳" },
            { val: "₹298 Cr+", label: "Benefits Disbursed", icon: "🏦" },
            { val: "12,840+", label: "Registered Employers", icon: "🏢" },
            { val: "33", label: "Districts Covered", icon: "🗺️" },
          ].map(s => (
            <div key={s.label}>
              <div style={{ fontSize: "1.5rem", marginBottom: "0.25rem" }}>{s.icon}</div>
              <div style={{ fontFamily: "'Teko', sans-serif", fontSize: "1.75rem", fontWeight: 700, color: "#f9a825", lineHeight: 1 }}>{s.val}</div>
              <div style={{ fontSize: "0.72rem", marginTop: "0.25rem", opacity: 0.8 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Footer ────────────────────────────────────────────────────
function GovFooter() {
  return (
    <footer>
      <div style={{ background: "#1a1a2e", color: "rgba(255,255,255,0.75)", padding: "2rem 1.25rem" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "1.5rem" }}>
          <div>
            <div style={{ fontFamily: "'Teko', sans-serif", fontSize: "1.25rem", fontWeight: 700, color: "white", marginBottom: "0.75rem" }}>T-GEIP</div>
            <p style={{ fontSize: "0.78rem", lineHeight: 1.7 }}>Official platform of the Department of Employment & Training, Government of Telangana. Launched under the Sarkari Graduate Support (SGS) scheme.</p>
          </div>
          <div>
            <div style={{ fontWeight: 700, color: "white", marginBottom: "0.75rem", fontSize: "0.85rem" }}>Quick Links</div>
            {["Graduate Registration", "Employer Login", "Check Benefit Status", "Find Jobs", "Skill Courses"].map(l => (
              <div key={l} style={{ fontSize: "0.78rem", marginBottom: "0.375rem" }}><a href="#" style={{ color: "rgba(255,255,255,0.65)", textDecoration: "none" }}>→ {l}</a></div>
            ))}
          </div>
          <div>
            <div style={{ fontWeight: 700, color: "white", marginBottom: "0.75rem", fontSize: "0.85rem" }}>Government Links</div>
            {["Telangana State Portal", "MeeSeva", "TSRJC", "EPFO Portal", "UIDAI"].map(l => (
              <div key={l} style={{ fontSize: "0.78rem", marginBottom: "0.375rem" }}><a href="#" style={{ color: "rgba(255,255,255,0.65)", textDecoration: "none" }}>→ {l}</a></div>
            ))}
          </div>
          <div>
            <div style={{ fontWeight: 700, color: "white", marginBottom: "0.75rem", fontSize: "0.85rem" }}>Help & Support</div>
            <div style={{ fontSize: "0.78rem", marginBottom: "0.375rem" }}>📞 Toll-Free: 1800-599-0019</div>
            <div style={{ fontSize: "0.78rem", marginBottom: "0.375rem" }}>✉️ support@tgeip.gov.in</div>
            <div style={{ fontSize: "0.78rem", marginBottom: "0.375rem" }}>⏰ Mon–Sat: 9:00 AM – 6:00 PM</div>
            <div style={{ fontSize: "0.78rem", marginTop: "0.75rem" }}>
              <span style={{ fontSize: "0.7rem", color: "rgba(255,255,255,0.5)" }}>Available in: English · తెలుగు</span>
            </div>
          </div>
        </div>
      </div>
      <div style={{ background: "#0d1b6e", color: "rgba(255,255,255,0.6)", padding: "0.625rem 1.25rem", fontSize: "0.72rem", display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "0.5rem" }}>
        <span>© 2024 Government of Telangana. All Rights Reserved.</span>
        <span style={{ display: "flex", gap: "1.25rem" }}>
          <a href="#" style={{ color: "rgba(255,255,255,0.6)", textDecoration: "none" }}>Privacy Policy</a>
          <a href="#" style={{ color: "rgba(255,255,255,0.6)", textDecoration: "none" }}>Terms of Use</a>
          <a href="#" style={{ color: "rgba(255,255,255,0.6)", textDecoration: "none" }}>RTI</a>
          <a href="#" style={{ color: "rgba(255,255,255,0.6)", textDecoration: "none" }}>Accessibility</a>
        </span>
      </div>
    </footer>
  );
}

// ── Main Page ─────────────────────────────────────────────────
export default function HomePage() {
  return (
    <div style={{ fontFamily: "'Noto Sans', 'Segoe UI', Arial, sans-serif" }}>
      <GovHeader />
      <HeroSection />
      <PortalSection />
      <StatsBanner />
      <FeaturesSection />
      <HowItWorksSection />
      <GovFooter />
    </div>
  );
}
