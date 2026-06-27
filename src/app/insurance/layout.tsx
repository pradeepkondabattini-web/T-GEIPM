"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Shield, LayoutDashboard, FileText, CreditCard, CheckCircle2, Settings, LogOut, ChevronRight, Menu, X, Bell } from "lucide-react";

const NAV_ITEMS = [
  { href: "/insurance/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/insurance/claims", label: "Claims Management", icon: FileText },
  { href: "/insurance/policies", label: "Policies", icon: Shield },
  { href: "/insurance/payments", label: "Payments", icon: CreditCard },
  { href: "/insurance/eligibility", label: "Eligibility Check", icon: CheckCircle2 },
  { href: "/insurance/settings", label: "Settings", icon: Settings },
];

export default function InsuranceLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  return (
    <div className="flex min-h-screen">
      {sidebarOpen && <div className="fixed inset-0 bg-black/60 z-30 lg:hidden" onClick={() => setSidebarOpen(false)} />}
      <aside className={`sidebar ${sidebarOpen ? "open" : ""}`}>
        <div className="flex items-center justify-between px-5 py-4 border-b border-white/5">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center"
              style={{ background: "linear-gradient(135deg, #be123c, #f43f5e)" }}>
              <Shield className="w-4 h-4 text-white" />
            </div>
            <div>
              <div className="text-sm font-bold text-rose-400">T-GEIP</div>
              <div className="text-[10px] text-slate-500">Insurance Portal</div>
            </div>
          </Link>
          <button className="lg:hidden text-slate-400" onClick={() => setSidebarOpen(false)}><X className="w-4 h-4" /></button>
        </div>
        <div className="mx-4 my-3 p-3 rounded-xl border border-rose-500/20 bg-rose-500/5">
          <div className="text-sm font-semibold text-white">National Insurance Co.</div>
          <div className="text-[11px] text-rose-400">Government Provider · Hyderabad</div>
          <div className="mt-1.5"><span className="badge badge-red text-[10px]">Govt. Empanelled</span></div>
        </div>
        <nav className="flex-1 px-3 py-2 space-y-0.5">
          {NAV_ITEMS.map(item => {
            const Icon = item.icon;
            const active = pathname === item.href;
            return (
              <Link key={item.href} href={item.href} className={`nav-item ${active ? "active" : ""}`} onClick={() => setSidebarOpen(false)}>
                <Icon className="w-4 h-4" /><span className="flex-1">{item.label}</span>
                {active && <ChevronRight className="w-3.5 h-3.5 opacity-60" />}
              </Link>
            );
          })}
        </nav>
        <div className="px-3 py-3 border-t border-white/5">
          <Link href="/auth/login" className="nav-item text-red-400 hover:bg-red-500/10"><LogOut className="w-4 h-4" /> Sign Out</Link>
        </div>
      </aside>
      <div className="main-content flex-1 flex flex-col">
        <header className="sticky top-0 z-20 flex items-center justify-between px-5 py-3 border-b border-white/5"
          style={{ background: "rgba(15,17,23,0.9)", backdropFilter: "blur(10px)" }}>
          <button className="lg:hidden text-slate-400" onClick={() => setSidebarOpen(true)}><Menu className="w-5 h-5" /></button>
          <div className="ml-auto flex items-center gap-3">
            <Link href="#" className="relative p-2 text-slate-400 hover:text-white">
              <Bell className="w-5 h-5" /><span className="notification-dot" />
            </Link>
          </div>
        </header>
        <main className="flex-1 p-5 md:p-6 animate-fade-in">{children}</main>
      </div>
    </div>
  );
}
