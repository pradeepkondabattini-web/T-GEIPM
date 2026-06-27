"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { GraduationCap, ChevronLeft, ArrowRight, CheckCircle2, Eye, EyeOff } from "lucide-react";
import { toast } from "sonner";

const STEPS = ["Personal Info", "Education", "Verification", "Account Setup"];

const DISTRICTS = [
  "Hyderabad","Rangareddy","Medchal-Malkajgiri","Sangareddy","Karimnagar",
  "Warangal Urban","Warangal Rural","Nalgonda","Khammam","Nizamabad",
  "Adilabad","Medak","Siddipet","Jagtial","Peddapalli","Mahbubnagar",
  "Suryapet","Bhadradri Kothagudem","Mancherial","Nirmal","Kamareddy",
  "Vikarabad","Rajanna Sircilla","Nagarkurnool","Wanaparthy","Narayanpet",
  "Jogulamba Gadwal","Mahabuabad","Mulugu","Yadadri Bhuvanagiri",
  "Bhupalapally","Kumuram Bheem","Jayashankar Bhupalpally"
];

const DEGREES = [
  "B.Tech / B.E.", "B.Sc", "B.Com", "B.A.", "BBA", "B.Pharm",
  "MBA", "M.Tech / M.E.", "M.Sc", "MCA", "M.Com",
  "Diploma (Engineering)", "Diploma (Other)", "ITI Certificate", "Other"
];

export default function RegisterPage() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [showPass, setShowPass] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [form, setForm] = useState({
    firstName: "", lastName: "", gender: "", dob: "",
    mobile: "", email: "", district: "", address: "",
    degree: "", specialization: "", institution: "",
    graduationYear: "", cgpa: "",
    aadhaar: "", aadhaarOtp: "",
    mobileOtp: "",
    password: "", confirmPassword: "",
    consent: false,
  });

  const set = (key: string, value: string | boolean) => setForm(f => ({ ...f, [key]: value }));

  const handleNext = async () => {
    if (step === 2 && !otpSent) {
      setLoading(true);
      await new Promise(r => setTimeout(r, 800));
      setOtpSent(true);
      toast.success("OTPs sent! Mobile: 123456, Aadhaar: 789012 (demo)");
      setLoading(false);
      return;
    }
    if (step < STEPS.length - 1) {
      setStep(s => s + 1);
    } else {
      handleSubmit();
    }
  };

  const handleSubmit = async () => {
    setLoading(true);
    await new Promise(r => setTimeout(r, 1500));
    toast.success("Registration successful! Your TCID: TG24738291847");
    await new Promise(r => setTimeout(r, 1000));
    router.push("/graduate/dashboard");
  };

  return (
    <div className="min-h-screen bg-surface-50">
      {/* Government Identity Strip */}
      <div className="h-2 w-full" style={{ background: "linear-gradient(90deg, #0d1b6e 0%, #2e7d32 50%, #e65100 100%)" }} />

      <div className="max-w-2xl mx-auto px-6 py-12">
        <Link href="/auth/login" className="inline-flex items-center gap-1.5 text-sm text-navy hover:text-saffron mb-8 font-semibold transition-colors">
          <ChevronLeft className="w-4 h-4" /> Back to Login
        </Link>

        {/* Header */}
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 rounded bg-navy flex items-center justify-center">
            <GraduationCap className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-navy">Graduate Registration</h1>
            <p className="text-xs text-slate-500 font-medium">T-GEIP — Government of Telangana</p>
          </div>
        </div>

        {/* Progress Steps */}
        <div className="flex items-center gap-2 mb-8 overflow-x-auto pb-2">
          {STEPS.map((s, i) => (
            <div key={i} className="flex items-center gap-2 flex-shrink-0">
              <div className={`flex items-center gap-2 ${i <= step ? "text-navy font-bold" : "text-slate-400 font-medium"}`}>
                <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all
                  ${i < step ? "bg-green text-white" : i === step ? "border-2 border-navy text-navy bg-white" : "border border-slate-300 text-slate-400 bg-white"}`}>
                  {i < step ? <CheckCircle2 className="w-4 h-4" /> : i + 1}
                </div>
                <span className="text-xs">{s}</span>
              </div>
              {i < STEPS.length - 1 && (
                <div className={`w-8 h-px flex-shrink-0 transition-colors ${i < step ? "bg-green" : "bg-slate-300"}`} />
              )}
            </div>
          ))}
        </div>

        <div className="card p-6 border-t-4 border-t-navy animate-slide-up shadow-sm">
          {/* STEP 0: Personal Info */}
          {step === 0 && (
            <div className="space-y-4">
              <h2 className="text-lg font-bold text-navy mb-4 border-b border-border pb-2">Personal Information</h2>
              <div className="grid grid-cols-2 gap-4">
                <div className="input-group">
                  <label className="input-label">First Name *</label>
                  <input className="input" placeholder="Ravi" value={form.firstName} onChange={e => set("firstName", e.target.value)} />
                </div>
                <div className="input-group">
                  <label className="input-label">Last Name *</label>
                  <input className="input" placeholder="Kumar" value={form.lastName} onChange={e => set("lastName", e.target.value)} />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="input-group">
                  <label className="input-label">Gender *</label>
                  <select className="input" value={form.gender} onChange={e => set("gender", e.target.value)}>
                    <option value="">Select</option>
                    <option>Male</option><option>Female</option><option>Transgender</option><option>Other</option>
                  </select>
                </div>
                <div className="input-group">
                  <label className="input-label">Date of Birth *</label>
                  <input className="input" type="date" value={form.dob} onChange={e => set("dob", e.target.value)} />
                </div>
              </div>
              <div className="input-group">
                <label className="input-label">Mobile Number *</label>
                <div className="flex gap-2">
                  <span className="input w-16 text-center flex-shrink-0 bg-slate-50">+91</span>
                  <input className="input flex-1" placeholder="9876543210" value={form.mobile} onChange={e => set("mobile", e.target.value)} />
                </div>
              </div>
              <div className="input-group">
                <label className="input-label">Email Address</label>
                <input className="input" type="email" placeholder="ravi@email.com" value={form.email} onChange={e => set("email", e.target.value)} />
              </div>
              <div className="input-group">
                <label className="input-label">District *</label>
                <select className="input" value={form.district} onChange={e => set("district", e.target.value)}>
                  <option value="">Select District</option>
                  {DISTRICTS.map(d => <option key={d}>{d}</option>)}
                </select>
              </div>
              <div className="input-group">
                <label className="input-label">Address</label>
                <textarea className="input min-h-[80px] resize-none" placeholder="Full residential address..."
                  value={form.address} onChange={e => set("address", e.target.value)} />
              </div>
            </div>
          )}

          {/* STEP 1: Education */}
          {step === 1 && (
            <div className="space-y-4">
              <h2 className="text-lg font-bold text-navy mb-4 border-b border-border pb-2">Education Details</h2>
              <div className="input-group">
                <label className="input-label">Highest Degree *</label>
                <select className="input" value={form.degree} onChange={e => set("degree", e.target.value)}>
                  <option value="">Select Degree</option>
                  {DEGREES.map(d => <option key={d}>{d}</option>)}
                </select>
              </div>
              <div className="input-group">
                <label className="input-label">Specialization / Branch *</label>
                <input className="input" placeholder="e.g. Computer Science, Mechanical Engineering" value={form.specialization} onChange={e => set("specialization", e.target.value)} />
              </div>
              <div className="input-group">
                <label className="input-label">Institution Name *</label>
                <input className="input" placeholder="e.g. Osmania University" value={form.institution} onChange={e => set("institution", e.target.value)} />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="input-group">
                  <label className="input-label">Graduation Year *</label>
                  <select className="input" value={form.graduationYear} onChange={e => set("graduationYear", e.target.value)}>
                    <option value="">Select Year</option>
                    {[2024, 2023, 2022, 2021, 2020].map(y => <option key={y}>{y}</option>)}
                  </select>
                </div>
                <div className="input-group">
                  <label className="input-label">CGPA / Percentage *</label>
                  <input className="input" placeholder="e.g. 7.8 or 78%" value={form.cgpa} onChange={e => set("cgpa", e.target.value)} />
                </div>
              </div>
              <div className="p-4 rounded border border-blue-200 bg-blue-50">
                <p className="text-xs text-blue-800 font-medium">
                  📎 You can upload mark sheets, degree certificates and other documents after registration from your profile dashboard.
                </p>
              </div>
            </div>
          )}

          {/* STEP 2: Verification */}
          {step === 2 && (
            <div className="space-y-4">
              <h2 className="text-lg font-bold text-navy mb-4 border-b border-border pb-2">Identity Verification</h2>
              <div className="p-4 rounded border border-amber-200 bg-amber-50 mb-4">
                <p className="text-xs text-amber-800 font-bold mb-1">⚠️ Aadhaar Privacy Notice</p>
                <p className="text-xs text-amber-700/80">
                  Your Aadhaar number is used ONLY for identity verification via UIDAI OTP. 
                  It is stored securely as a one-way SHA-256 hash.
                </p>
              </div>
              <div className="input-group">
                <label className="input-label">Aadhaar Number *</label>
                <input className="input tracking-widest text-lg py-2" placeholder="XXXX XXXX XXXX" maxLength={12}
                  value={form.aadhaar} onChange={e => set("aadhaar", e.target.value)} />
              </div>
              {!otpSent ? (
                <button onClick={handleNext} className="btn btn-primary w-full" disabled={loading}>
                  {loading && <span className="animate-spin w-4 h-4 border-2 border-white/20 border-t-white rounded-full" />}
                  {loading ? "Sending OTPs..." : "Send Verification OTPs"}
                </button>
              ) : (
                <>
                  <div className="input-group">
                    <label className="input-label">Aadhaar OTP (from UIDAI) *</label>
                    <input className="input text-center tracking-widest text-lg py-2" placeholder="• • • • • •"
                      maxLength={6} value={form.aadhaarOtp} onChange={e => set("aadhaarOtp", e.target.value)} />
                    <p className="text-[10px] font-medium text-green mt-1">Demo: Use any 6-digit OTP</p>
                  </div>
                  <div className="input-group">
                    <label className="input-label">Mobile OTP (SMS to {form.mobile || "+91 XXXXXXXXXX"}) *</label>
                    <input className="input text-center tracking-widest text-lg py-2" placeholder="• • • • • •"
                      maxLength={6} value={form.mobileOtp} onChange={e => set("mobileOtp", e.target.value)} />
                  </div>
                </>
              )}
            </div>
          )}

          {/* STEP 3: Account Setup */}
          {step === 3 && (
            <div className="space-y-4">
              <h2 className="text-lg font-bold text-navy mb-4 border-b border-border pb-2">Create Your Account</h2>
              <div className="input-group">
                <label className="input-label">Password *</label>
                <div className="relative">
                  <input className="input pr-10" type={showPass ? "text" : "password"}
                    placeholder="Min 8 chars, uppercase, number, symbol"
                    value={form.password} onChange={e => set("password", e.target.value)} />
                  <button type="button" onClick={() => setShowPass(!showPass)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-navy">
                    {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>
              <div className="input-group">
                <label className="input-label">Confirm Password *</label>
                <input className="input" type="password" placeholder="Re-enter password"
                  value={form.confirmPassword} onChange={e => set("confirmPassword", e.target.value)} />
              </div>
              <div className="p-4 rounded border border-border bg-slate-50 space-y-2 mt-2">
                <p className="text-xs font-bold text-navy uppercase tracking-wider">Consent & Declaration</p>
                <label className="flex items-start gap-3 cursor-pointer">
                  <input type="checkbox" className="mt-0.5 flex-shrink-0 w-4 h-4 text-navy border-slate-300 rounded focus:ring-navy"
                    checked={form.consent} onChange={e => set("consent", e.target.checked)} />
                  <span className="text-xs font-medium text-slate-600 leading-relaxed">
                    I declare that all information provided is true and accurate. I consent to the 
                    Government of Telangana processing my personal data for employment assistance,
                    benefit eligibility and fraud detection purposes.
                  </span>
                </label>
              </div>
              <div className="p-3 rounded border border-green/30 bg-green/5 text-center mt-2">
                <p className="text-xs text-green font-bold">
                  🎉 Upon registration, you will receive your unique Telangana Career ID (TCID).
                </p>
              </div>
            </div>
          )}

          {/* Navigation */}
          <div className="flex gap-3 mt-6 pt-4 border-t border-border">
            {step > 0 && (
              <button onClick={() => setStep(s => s - 1)} className="btn btn-outline border-slate-300 text-slate-600 hover:bg-slate-50 flex-1">
                ← Back
              </button>
            )}
            {(step !== 2 || otpSent) && (
              <button onClick={handleNext} className="btn btn-primary flex-1" disabled={loading}>
                {loading && <span className="animate-spin w-4 h-4 border-2 border-white/20 border-t-white rounded-full" />}
                {step === STEPS.length - 1
                  ? (loading ? "Registering..." : "Complete Registration")
                  : (loading ? "Processing..." : "Continue")}
                {!loading && <ArrowRight className="w-4 h-4" />}
              </button>
            )}
          </div>
        </div>

        <p className="text-center text-xs font-semibold text-slate-500 mt-6">
          Already registered?{" "}
          <Link href="/auth/login" className="text-navy hover:text-saffron transition-colors">Sign In here</Link>
        </p>
      </div>
    </div>
  );
}
