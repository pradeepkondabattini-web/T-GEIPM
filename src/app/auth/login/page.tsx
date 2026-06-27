"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { GraduationCap, Eye, EyeOff, ArrowRight, Shield, Smartphone, ChevronLeft } from "lucide-react";
import { toast } from "sonner";

const DEMO_ACCOUNTS = [
  { role: "Graduate", email: "graduate@demo.tgeip.gov.in", password: "Demo@1234", href: "/graduate/dashboard", badge: "badge-brand" },
  { role: "Employer", email: "employer@demo.tgeip.gov.in", password: "Demo@1234", href: "/employer/dashboard", badge: "badge-green" },
  { role: "Institution", email: "institution@demo.tgeip.gov.in", password: "Demo@1234", href: "/institution/dashboard", badge: "badge-yellow" },
  { role: "Insurance", email: "insurance@demo.tgeip.gov.in", password: "Demo@1234", href: "/insurance/dashboard", badge: "badge-red" },
  { role: "Admin", email: "admin@demo.tgeip.gov.in", password: "Demo@1234", href: "/admin/dashboard", badge: "badge-gray" },
];

export default function LoginPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState<"login" | "mfa">("login");
  const [form, setForm] = useState({ email: "", password: "", otp: "" });

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const account = DEMO_ACCOUNTS.find(a => a.email === form.email && form.password === a.password);
    await new Promise(r => setTimeout(r, 1000));

    if (account) {
      if (step === "login") {
        setStep("mfa");
        toast.success("OTP sent to your registered mobile number");
      } else {
        toast.success(`Welcome! Redirecting to ${account.role} portal...`);
        await new Promise(r => setTimeout(r, 800));
        router.push(account.href);
      }
    } else {
      toast.error("Invalid credentials. Use demo accounts below.");
    }
    setLoading(false);
  };

  const quickLogin = async (account: typeof DEMO_ACCOUNTS[0]) => {
    setLoading(true);
    toast.success(`Signing in as ${account.role}...`);
    await new Promise(r => setTimeout(r, 600));
    router.push(account.href);
  };

  return (
    <div className="min-h-screen flex" style={{ background: "#f8f9fa" }}>
      {/* LEFT — Branding (Government Navy Theme) */}
      <div className="hidden lg:flex flex-col w-1/2 p-12 relative overflow-hidden"
        style={{ background: "linear-gradient(135deg, #0d1b6e 0%, #1565c0 100%)" }}>
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-20 left-20 w-72 h-72 rounded-full blur-3xl opacity-20"
            style={{ background: "radial-gradient(circle, #e65100, transparent)" }} />
          <div className="absolute bottom-20 right-10 w-56 h-56 rounded-full blur-3xl opacity-20"
            style={{ background: "radial-gradient(circle, #2e7d32, transparent)" }} />
        </div>
        <Link href="/" className="flex items-center gap-3 mb-16 relative z-10 text-white hover:opacity-90">
          <div className="w-10 h-10 rounded flex items-center justify-center bg-saffron">
            <GraduationCap className="w-5 h-5 text-navy" />
          </div>
          <div>
            <div className="font-bold text-lg leading-tight tracking-wide" style={{ fontFamily: "'Teko', sans-serif" }}>T-GEIP</div>
            <div className="text-[10px] text-white/70 uppercase tracking-widest">Government of Telangana</div>
          </div>
        </Link>
        <div className="relative z-10 flex-1 flex flex-col justify-center">
          <h1 className="text-4xl font-bold text-white mb-4">
            Welcome Back to<br />
            <span className="text-saffron">T-GEIP Platform</span>
          </h1>
          <p className="text-white/80 text-lg mb-10 leading-relaxed max-w-lg">
            Telangana's comprehensive graduate employability and income protection platform.
            Serving 4.2 lakh+ graduates across 33 districts.
          </p>
          <div className="space-y-4">
            {[
              { icon: Shield, text: "Bank-grade AES-256 encryption" },
              { icon: Smartphone, text: "Multi-factor authentication (MFA)" },
              { icon: GraduationCap, text: "Aadhaar-verified identities" },
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <div key={i} className="flex items-center gap-3 text-white/90">
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-white/10 border border-white/20">
                    <Icon className="w-4 h-4 text-green" />
                  </div>
                  <span className="text-sm font-medium">{item.text}</span>
                </div>
              );
            })}
          </div>
        </div>
        <div className="relative z-10 text-xs text-white/50">
          © 2024 Government of Telangana. All rights reserved.
        </div>
      </div>

      {/* RIGHT — Login Form (Light Theme) */}
      <div className="flex-1 flex flex-col items-center justify-center p-6 bg-surface-50">
        <div className="w-full max-w-md animate-slide-up">
          <Link href="/" className="inline-flex items-center gap-1.5 text-sm text-navy hover:text-saffron mb-8 font-semibold transition-colors">
            <ChevronLeft className="w-4 h-4" /> Back to Home
          </Link>

          <div className="card p-8 border-t-4 border-t-navy">
            {step === "login" ? (
              <>
                <div className="mb-6">
                  <h2 className="text-2xl font-bold text-navy mb-1">Sign In</h2>
                  <p className="text-sm text-slate-500">Access your T-GEIP portal</p>
                </div>
                <form onSubmit={handleLogin} className="space-y-4">
                  <div className="input-group">
                    <label className="input-label">Email / Mobile</label>
                    <input className="input" type="email" placeholder="your@email.gov.in"
                      value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                      required />
                  </div>
                  <div className="input-group">
                    <label className="input-label">Password</label>
                    <div className="relative">
                      <input className="input pr-10"
                        type={showPassword ? "text" : "password"}
                        placeholder="Enter password"
                        value={form.password}
                        onChange={e => setForm(f => ({ ...f, password: e.target.value }))}
                        required />
                      <button type="button" onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-navy transition-colors">
                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <label className="flex items-center gap-2 text-slate-600 font-medium cursor-pointer">
                      <input type="checkbox" className="rounded border-slate-300 text-navy focus:ring-navy" /> Remember me
                    </label>
                    <a href="#" className="text-navy font-semibold hover:text-saffron transition-colors">Forgot Password?</a>
                  </div>
                  <button type="submit" className="btn btn-primary w-full" disabled={loading}>
                    {loading ? <span className="animate-spin w-4 h-4 border-2 border-white/20 border-t-white rounded-full" /> : null}
                    {loading ? "Signing In..." : "Continue"} {!loading && <ArrowRight className="w-4 h-4" />}
                  </button>
                </form>
              </>
            ) : (
              <>
                <div className="mb-6">
                  <h2 className="text-2xl font-bold text-navy mb-1">Verify OTP</h2>
                  <p className="text-sm text-slate-500">Enter the 6-digit OTP sent to your registered mobile</p>
                </div>
                <form onSubmit={handleLogin} className="space-y-4">
                  <div className="input-group">
                    <label className="input-label">One-Time Password</label>
                    <input className="input text-2xl tracking-widest text-center py-3" type="text"
                      placeholder="• • • • • •" maxLength={6}
                      value={form.otp} onChange={e => setForm(f => ({ ...f, otp: e.target.value }))} />
                  </div>
                  <button type="submit" className="btn btn-primary w-full" disabled={loading}>
                    {loading && <span className="animate-spin w-4 h-4 border-2 border-white/20 border-t-white rounded-full" />}
                    {loading ? "Verifying..." : "Verify & Sign In"}
                  </button>
                  <button type="button" onClick={() => setStep("login")} className="btn btn-ghost w-full text-navy font-semibold hover:bg-slate-100">
                    ← Back to Login
                  </button>
                </form>
              </>
            )}

            <div className="mt-6 pt-6 border-t border-border">
              <p className="text-xs text-center text-slate-500 mb-3 font-semibold uppercase">Don't have an account?</p>
              <Link href="/auth/register" className="btn btn-outline border-green text-green hover:bg-green hover:text-white w-full">
                Register as Graduate
              </Link>
            </div>
          </div>

          {/* Demo Accounts */}
          <div className="mt-6 card p-4 border border-border shadow-sm">
            <p className="text-xs text-slate-500 mb-3 font-bold uppercase tracking-wider">Quick Demo Access</p>
            <div className="grid grid-cols-1 gap-2">
              {DEMO_ACCOUNTS.map(acc => (
                <button key={acc.role} onClick={() => quickLogin(acc)}
                  className="flex items-center justify-between p-2.5 rounded hover:bg-slate-50 transition-all border border-border hover:border-navy text-left w-full bg-white">
                  <div className="flex items-center gap-2">
                    <span className={`badge ${acc.badge} text-[10px]`}>{acc.role}</span>
                    <span className="text-xs text-slate-600 font-medium">{acc.email}</span>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
