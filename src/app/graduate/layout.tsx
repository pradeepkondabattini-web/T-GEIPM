"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  GraduationCap, LayoutDashboard, User, Briefcase,
  BookOpen, Award, CreditCard, Bell, Settings, Shield,
  LogOut, ChevronRight, Menu, X, TrendingUp, FileText, HelpCircle
} from "lucide-react";

const NAV_ITEMS = [
  { href: "/graduate/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/graduate/profile", label: "My Profile", icon: User },
  { href: "/graduate/jobs", label: "Job Matches", icon: Briefcase },
  { href: "/graduate/assessments", label: "Assessments", icon: Award },
  { href: "/graduate/courses", label: "Skill Development", icon: BookOpen },
  { href: "/graduate/benefits", label: "Income Support", icon: CreditCard },
  { href: "/graduate/insurance", label: "Insurance Claims", icon: Shield },
  { href: "/graduate/applications", label: "My Applications", icon: FileText },
  { href: "/graduate/score", label: "Employability Score", icon: TrendingUp },
  { href: "/graduate/notifications", label: "Notifications", icon: Bell },
  { href: "/graduate/resume", label: "Resume Builder", icon: FileText },
];

const BOTTOM_NAV = [
  { href: "/graduate/settings", label: "Settings", icon: Settings },
  { href: "/graduate/help", label: "Help & Support", icon: HelpCircle },
];

export default function GraduateLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "#f8f9fa" }}>
      {sidebarOpen && (
        <div className="fixed inset-0 z-30 lg:hidden" style={{ background: "rgba(0,0,0,0.5)" }} onClick={() => setSidebarOpen(false)} />
      )}

      {/* ── SIDEBAR ── */}
      <aside className={`sidebar ${sidebarOpen ? "open" : ""}`}>
        {/* Logo */}
        <div style={{ borderBottom: "2px solid #0d1b6e", padding: "0.875rem 1rem", background: "#0d1b6e" }}>
          <Link href="/" style={{ display: "flex", alignItems: "center", gap: "0.75rem", textDecoration: "none" }}>
            <div style={{ width: 36, height: 36, borderRadius: "4px", background: "#f9a825", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <GraduationCap style={{ width: 20, height: 20, color: "#0d1b6e" }} />
            </div>
            <div>
              <div style={{ fontFamily: "'Teko', sans-serif", fontSize: "1.15rem", fontWeight: 700, color: "white", lineHeight: 1.1 }}>T-GEIP</div>
              <div style={{ fontSize: "0.62rem", color: "rgba(255,255,255,0.7)", textTransform: "uppercase", letterSpacing: "0.05em" }}>Graduate Portal</div>
            </div>
          </Link>
          <button className="lg:hidden" style={{ position: "absolute", right: "1rem", top: "1rem", color: "rgba(255,255,255,0.7)", background: "none", border: "none", cursor: "pointer" }} onClick={() => setSidebarOpen(false)}>
            <X style={{ width: 18, height: 18 }} />
          </button>
        </div>

        {/* User Card */}
        <div style={{ margin: "0.75rem", padding: "0.75rem", background: "#e8eaf6", border: "1px solid #9fa8da", borderRadius: "4px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.625rem" }}>
            <div style={{ width: 36, height: 36, borderRadius: "50%", background: "#0d1b6e", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "0.8rem", fontWeight: 700, color: "white", flexShrink: 0 }}>
              RK
            </div>
            <div style={{ minWidth: 0 }}>
              <div style={{ fontSize: "0.85rem", fontWeight: 700, color: "#0d1b6e", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>Ravi Kumar</div>
              <div style={{ fontSize: "0.68rem", color: "#495057" }}>TCID: TG24738291847</div>
            </div>
          </div>
          <div style={{ marginTop: "0.5rem", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <span className="badge badge-green" style={{ fontSize: "0.62rem" }}>Active Job Seeker</span>
            <span style={{ fontSize: "0.72rem", fontWeight: 700, color: "#0d1b6e" }}>Score: 72/100</span>
          </div>
        </div>

        {/* Navigation */}
        <nav style={{ flex: 1, padding: "0.5rem 0.625rem", overflowY: "auto" }}>
          <div style={{ fontSize: "0.65rem", fontWeight: 700, color: "#9e9e9e", textTransform: "uppercase", letterSpacing: "0.08em", padding: "0.5rem 0.25rem 0.25rem" }}>Navigation</div>
          {NAV_ITEMS.map(item => {
            const Icon = item.icon;
            const active = pathname === item.href;
            return (
              <Link key={item.href} href={item.href}
                className={`nav-item ${active ? "active" : ""}`}
                style={{ marginBottom: "1px" }}
                onClick={() => setSidebarOpen(false)}>
                <Icon style={{ width: 15, height: 15, flexShrink: 0 }} />
                <span style={{ flex: 1, fontSize: "0.825rem" }}>{item.label}</span>
                {active && <ChevronRight style={{ width: 13, height: 13, opacity: 0.6 }} />}
              </Link>
            );
          })}
        </nav>

        {/* Bottom Nav */}
        <div style={{ padding: "0.5rem 0.625rem", borderTop: "1px solid #dee2e6" }}>
          {BOTTOM_NAV.map(item => {
            const Icon = item.icon;
            return (
              <Link key={item.href} href={item.href} className="nav-item" style={{ marginBottom: "1px" }}>
                <Icon style={{ width: 15, height: 15 }} />
                <span style={{ fontSize: "0.825rem" }}>{item.label}</span>
              </Link>
            );
          })}
          <Link href="/auth/login" className="nav-item" style={{ color: "#c62828", marginBottom: "1px" }}>
            <LogOut style={{ width: 15, height: 15 }} />
            <span style={{ fontSize: "0.825rem" }}>Sign Out</span>
          </Link>
        </div>
      </aside>

      {/* ── MAIN CONTENT ── */}
      <div className="main-content" style={{ flex: 1, display: "flex", flexDirection: "column" }}>
        {/* Topbar */}
        <header style={{
          position: "sticky", top: 0, zIndex: 20,
          background: "#ffffff", borderBottom: "2px solid #0d1b6e",
          display: "flex", alignItems: "center", justifyContent: "space-between",
          padding: "0.625rem 1.25rem", boxShadow: "0 2px 6px rgba(0,0,0,0.06)"
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
            <button className="lg:hidden" style={{ background: "none", border: "none", cursor: "pointer", color: "#0d1b6e" }} onClick={() => setSidebarOpen(true)}>
              <Menu style={{ width: 20, height: 20 }} />
            </button>
            {/* Breadcrumb */}
            <div style={{ fontSize: "0.75rem", color: "#6c757d", display: "flex", alignItems: "center", gap: "0.375rem" }}>
              <span style={{ color: "#0d1b6e", fontWeight: 600 }}>T-GEIP</span>
              <span>›</span>
              <span>Graduate Portal</span>
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
            {/* Live badge */}
            <div style={{ display: "flex", alignItems: "center", gap: "0.375rem", fontSize: "0.7rem", color: "#2e7d32" }}>
              <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#2e7d32", display: "inline-block" }} className="animate-pulse" />
              Live
            </div>

            <Link href="/graduate/notifications" style={{ position: "relative", padding: "0.375rem", color: "#495057", display: "flex" }}>
              <Bell style={{ width: 18, height: 18 }} />
              <span className="notification-dot" />
            </Link>

            <div style={{ width: 32, height: 32, borderRadius: "50%", background: "#0d1b6e", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "0.75rem", fontWeight: 700, color: "white" }}>
              RK
            </div>
          </div>
        </header>

        {/* Sub-banner: Portal identity */}
        <div style={{ background: "#e8eaf6", borderBottom: "1px solid #9fa8da", padding: "0.375rem 1.25rem", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <span style={{ fontSize: "0.72rem", fontWeight: 600, color: "#0d1b6e" }}>🎓 Graduate Portal — Telangana Graduate Employability & Income Protection Platform</span>
          <span style={{ fontSize: "0.68rem", color: "#495057" }}>Govt. of Telangana</span>
        </div>

        {/* Page Content */}
        <main style={{ flex: 1, padding: "1.5rem", background: "#f8f9fa" }} className="animate-fade-in">
          {children}
        </main>
      </div>
    </div>
  );
}
