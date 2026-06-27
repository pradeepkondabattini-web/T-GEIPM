"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard, Users, Briefcase, CreditCard, AlertTriangle,
  BarChart3, Settings, FileText, Building2, LogOut,
  ChevronRight, Menu, X, Database, Shield, Globe,
  Bell, TrendingUp
} from "lucide-react";

const NAV_SECTIONS = [
  {
    section: "Overview",
    items: [
      { href: "/admin/dashboard",  label: "Dashboard",        icon: LayoutDashboard },
      { href: "/admin/analytics",  label: "Analytics",        icon: BarChart3 },
      { href: "/admin/workforce",  label: "Workforce Intel",  icon: TrendingUp },
    ]
  },
  {
    section: "Management",
    items: [
      { href: "/admin/graduates",    label: "Graduate Registry",  icon: Users },
      { href: "/admin/employers",    label: "Employer Registry",  icon: Building2 },
      { href: "/admin/institutions", label: "Institutions",        icon: Database },
      { href: "/admin/jobs",         label: "Job Board",           icon: Briefcase },
    ]
  },
  {
    section: "Finance",
    items: [
      { href: "/admin/benefits",   label: "Benefits & Payments", icon: CreditCard },
      { href: "/admin/insurance",  label: "Insurance Claims",    icon: Shield },
    ]
  },
  {
    section: "Security",
    items: [
      { href: "/admin/fraud", label: "Fraud Monitoring", icon: AlertTriangle },
      { href: "/admin/audit", label: "Audit Logs",       icon: FileText },
    ]
  },
  {
    section: "System",
    items: [
      { href: "/admin/reports",        label: "Reports",        icon: FileText },
      { href: "/admin/notifications",  label: "Notifications",  icon: Bell },
      { href: "/admin/config",         label: "System Config",  icon: Settings },
    ]
  },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "#f8f9fa" }}>
      {sidebarOpen && (
        <div className="fixed inset-0 z-30 lg:hidden" style={{ background: "rgba(0,0,0,0.5)" }} onClick={() => setSidebarOpen(false)} />
      )}

      {/* ── SIDEBAR ── */}
      <aside className={`sidebar ${sidebarOpen ? "open" : ""}`} style={{ width: "250px" }}>
        {/* Header */}
        <div style={{ background: "#7b1fa2", padding: "0.875rem 1rem", borderBottom: "2px solid #4a148c" }}>
          <Link href="/" style={{ display: "flex", alignItems: "center", gap: "0.75rem", textDecoration: "none" }}>
            <div style={{ width: 36, height: 36, borderRadius: "4px", background: "#f9a825", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <Shield style={{ width: 20, height: 20, color: "#4a148c" }} />
            </div>
            <div>
              <div style={{ fontFamily: "'Teko', sans-serif", fontSize: "1.1rem", fontWeight: 700, color: "white", lineHeight: 1.1 }}>T-GEIP Admin</div>
              <div style={{ fontSize: "0.6rem", color: "rgba(255,255,255,0.7)", textTransform: "uppercase", letterSpacing: "0.05em" }}>Govt. of Telangana</div>
            </div>
          </Link>
          <button className="lg:hidden" style={{ position: "absolute", right: "1rem", top: "1rem", color: "rgba(255,255,255,0.7)", background: "none", border: "none", cursor: "pointer" }} onClick={() => setSidebarOpen(false)}>
            <X style={{ width: 18, height: 18 }} />
          </button>
        </div>

        {/* Admin badge */}
        <div style={{ margin: "0.75rem", padding: "0.75rem", background: "#f3e5f5", border: "1px solid #ce93d8", borderRadius: "4px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.625rem" }}>
            <div style={{ width: 36, height: 36, borderRadius: "50%", background: "#7b1fa2", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "0.8rem", fontWeight: 700, color: "white", flexShrink: 0 }}>SA</div>
            <div>
              <div style={{ fontSize: "0.85rem", fontWeight: 700, color: "#4a148c" }}>S. Anand Reddy</div>
              <div style={{ fontSize: "0.68rem", color: "#6a1b9a" }}>Super Admin · IT Dept.</div>
            </div>
          </div>
        </div>

        {/* Nav */}
        <nav style={{ flex: 1, padding: "0.25rem 0.625rem", overflowY: "auto" }}>
          {NAV_SECTIONS.map(section => (
            <div key={section.section} style={{ marginBottom: "0.25rem" }}>
              <div style={{ fontSize: "0.62rem", fontWeight: 700, color: "#9e9e9e", textTransform: "uppercase", letterSpacing: "0.08em", padding: "0.5rem 0.375rem 0.25rem" }}>{section.section}</div>
              {section.items.map(item => {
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
            </div>
          ))}
        </nav>

        <div style={{ padding: "0.5rem 0.625rem", borderTop: "1px solid #dee2e6" }}>
          <Link href="/" className="nav-item" style={{ color: "#c62828" }}>
            <LogOut style={{ width: 14, height: 14 }} /> <span style={{ fontSize: "0.8rem" }}>Sign Out</span>
          </Link>
        </div>
      </aside>

      {/* ── MAIN ── */}
      <div style={{ flex: 1, marginLeft: "250px", display: "flex", flexDirection: "column" }}>
        <header style={{
          position: "sticky", top: 0, zIndex: 20,
          background: "#ffffff", borderBottom: "2px solid #7b1fa2",
          display: "flex", alignItems: "center", justifyContent: "space-between",
          padding: "0.625rem 1.25rem", boxShadow: "0 2px 6px rgba(0,0,0,0.06)"
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
            <button className="lg:hidden" style={{ background: "none", border: "none", cursor: "pointer", color: "#7b1fa2" }} onClick={() => setSidebarOpen(true)}>
              <Menu style={{ width: 20, height: 20 }} />
            </button>
            <div style={{ fontSize: "0.75rem", color: "#6c757d", display: "flex", alignItems: "center", gap: "0.375rem" }}>
              <Globe style={{ width: 13, height: 13 }} />
              <span style={{ color: "#7b1fa2", fontWeight: 600 }}>T-GEIP</span>
              <span>›</span>
              <span>Admin Portal</span>
              <span>·</span>
              <span style={{ color: "#2e7d32", fontWeight: 600 }}>Telangana, India</span>
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "0.375rem", fontSize: "0.7rem", color: "#2e7d32" }}>
              <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#2e7d32", display: "inline-block" }} className="animate-pulse" />
              Live
            </div>
            <Link href="/admin/notifications" style={{ position: "relative", padding: "0.375rem", color: "#495057", display: "flex" }}>
              <Bell style={{ width: 18, height: 18 }} />
              <span className="notification-dot" />
            </Link>
            <div style={{ width: 32, height: 32, borderRadius: "50%", background: "#7b1fa2", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "0.75rem", fontWeight: 700, color: "white" }}>SA</div>
          </div>
        </header>

        <div style={{ background: "#f3e5f5", borderBottom: "1px solid #ce93d8", padding: "0.375rem 1.25rem", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <span style={{ fontSize: "0.72rem", fontWeight: 600, color: "#4a148c" }}>🛡️ Admin Portal — T-GEIP Government Administration Console</span>
          <span style={{ fontSize: "0.68rem", color: "#6a1b9a" }}>Restricted Access · Govt. of Telangana</span>
        </div>

        <main style={{ flex: 1, padding: "1.5rem", background: "#f8f9fa" }} className="animate-fade-in">
          {children}
        </main>
      </div>
    </div>
  );
}
