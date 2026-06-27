"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Briefcase, LayoutDashboard, Users, Calendar, TrendingUp, Settings, LogOut, ChevronRight, Menu, X, Bell, PlusCircle, FileText } from "lucide-react";

const NAV_ITEMS = [
  { href: "/employer/dashboard",  label: "Dashboard",       icon: LayoutDashboard },
  { href: "/employer/jobs",       label: "Job Postings",    icon: Briefcase },
  { href: "/employer/post-job",   label: "Post a Job",      icon: PlusCircle },
  { href: "/employer/candidates", label: "Candidate Search",icon: Users },
  { href: "/employer/interviews", label: "Interviews",      icon: Calendar },
  { href: "/employer/hired",      label: "Hired Graduates", icon: FileText },
  { href: "/employer/analytics",  label: "Analytics",       icon: TrendingUp },
  { href: "/employer/settings",   label: "Settings",        icon: Settings },
];

export default function EmployerLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "#f8f9fa" }}>
      {sidebarOpen && <div className="fixed inset-0 z-30 lg:hidden" style={{ background: "rgba(0,0,0,0.5)" }} onClick={() => setSidebarOpen(false)} />}

      {/* ── SIDEBAR ── */}
      <aside className={`sidebar ${sidebarOpen ? "open" : ""}`}>
        {/* Logo header */}
        <div style={{ background: "#1b5e20", padding: "0.875rem 1rem", borderBottom: "2px solid #388e3c" }}>
          <Link href="/" style={{ display: "flex", alignItems: "center", gap: "0.75rem", textDecoration: "none" }}>
            <div style={{ width: 36, height: 36, borderRadius: "4px", background: "#f9a825", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <Briefcase style={{ width: 20, height: 20, color: "#1b5e20" }} />
            </div>
            <div>
              <div style={{ fontFamily: "'Teko', sans-serif", fontSize: "1.1rem", fontWeight: 700, color: "white", lineHeight: 1.1 }}>T-GEIP</div>
              <div style={{ fontSize: "0.6rem", color: "rgba(255,255,255,0.7)", textTransform: "uppercase", letterSpacing: "0.05em" }}>Employer Portal</div>
            </div>
          </Link>
          <button className="lg:hidden" style={{ position: "absolute", right: "1rem", top: "1rem", color: "rgba(255,255,255,0.7)", background: "none", border: "none", cursor: "pointer" }} onClick={() => setSidebarOpen(false)}>
            <X style={{ width: 18, height: 18 }} />
          </button>
        </div>

        {/* Employer badge */}
        <div style={{ margin: "0.75rem", padding: "0.75rem", background: "#e8f5e9", border: "1px solid #a5d6a7", borderRadius: "4px" }}>
          <div style={{ fontSize: "0.875rem", fontWeight: 700, color: "#1b5e20" }}>Cyient Limited</div>
          <div style={{ fontSize: "0.7rem", color: "#2e7d32", marginTop: "1px" }}>IT / Engineering · Hyderabad</div>
          <div style={{ display: "flex", gap: "0.375rem", marginTop: "0.375rem" }}>
            <span className="badge badge-green" style={{ fontSize: "0.6rem" }}>Verified ✓</span>
            <span className="badge badge-blue" style={{ fontSize: "0.6rem" }}>EPFO Linked</span>
          </div>
        </div>

        {/* Quick action */}
        <div style={{ padding: "0 0.625rem", marginBottom: "0.5rem" }}>
          <Link href="/employer/post-job" style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "0.5rem", background: "#0d1b6e", color: "white", padding: "0.5rem", borderRadius: "4px", textDecoration: "none", fontSize: "0.8rem", fontWeight: 700 }}>
            <PlusCircle style={{ width: 15, height: 15 }} /> Post a New Job
          </Link>
        </div>

        {/* Nav */}
        <nav style={{ flex: 1, padding: "0.25rem 0.625rem", overflowY: "auto" }}>
          <div style={{ fontSize: "0.62rem", fontWeight: 700, color: "#9e9e9e", textTransform: "uppercase", letterSpacing: "0.08em", padding: "0.375rem 0.25rem 0.25rem" }}>Navigation</div>
          {NAV_ITEMS.map(item => {
            const Icon = item.icon;
            const active = pathname === item.href;
            return (
              <Link key={item.href} href={item.href}
                className={`nav-item ${active ? "active" : ""}`}
                style={{ marginBottom: "1px" }}
                onClick={() => setSidebarOpen(false)}>
                <Icon style={{ width: 14, height: 14, flexShrink: 0 }} />
                <span style={{ flex: 1, fontSize: "0.8rem" }}>{item.label}</span>
                {active && <ChevronRight style={{ width: 12, height: 12, opacity: 0.6 }} />}
              </Link>
            );
          })}
        </nav>

        <div style={{ padding: "0.5rem 0.625rem", borderTop: "1px solid #dee2e6" }}>
          <Link href="/auth/login" className="nav-item" style={{ color: "#c62828" }}>
            <LogOut style={{ width: 14, height: 14 }} />
            <span style={{ fontSize: "0.8rem" }}>Sign Out</span>
          </Link>
        </div>
      </aside>

      {/* ── MAIN ── */}
      <div className="main-content" style={{ flex: 1, display: "flex", flexDirection: "column" }}>
        <header style={{
          position: "sticky", top: 0, zIndex: 20,
          background: "#ffffff", borderBottom: "2px solid #2e7d32",
          display: "flex", alignItems: "center", justifyContent: "space-between",
          padding: "0.625rem 1.25rem", boxShadow: "0 2px 6px rgba(0,0,0,0.06)"
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
            <button className="lg:hidden" style={{ background: "none", border: "none", cursor: "pointer", color: "#2e7d32" }} onClick={() => setSidebarOpen(true)}>
              <Menu style={{ width: 20, height: 20 }} />
            </button>
            <div style={{ fontSize: "0.75rem", color: "#6c757d", display: "flex", alignItems: "center", gap: "0.375rem" }}>
              <span style={{ color: "#2e7d32", fontWeight: 600 }}>T-GEIP</span>
              <span>›</span>
              <span>Employer Portal</span>
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "0.375rem", fontSize: "0.7rem", color: "#2e7d32" }}>
              <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#2e7d32", display: "inline-block" }} className="animate-pulse" />
              Live
            </div>
            <Link href="/employer/notifications" style={{ position: "relative", padding: "0.375rem", color: "#495057", display: "flex" }}>
              <Bell style={{ width: 18, height: 18 }} />
              <span className="notification-dot" />
            </Link>
            <div style={{ width: 32, height: 32, borderRadius: "50%", background: "#2e7d32", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "0.75rem", fontWeight: 700, color: "white" }}>CL</div>
          </div>
        </header>

        <div style={{ background: "#e8f5e9", borderBottom: "1px solid #a5d6a7", padding: "0.375rem 1.25rem", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <span style={{ fontSize: "0.72rem", fontWeight: 600, color: "#1b5e20" }}>🏢 Employer Portal — Hire Verified Telangana Graduates</span>
          <span style={{ fontSize: "0.68rem", color: "#2e7d32" }}>Verified Employer · EPFO Linked</span>
        </div>

        <main style={{ flex: 1, padding: "1.5rem", background: "#f8f9fa" }} className="animate-fade-in">
          {children}
        </main>
      </div>
    </div>
  );
}
