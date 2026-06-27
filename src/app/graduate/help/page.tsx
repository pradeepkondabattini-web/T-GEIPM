"use client";
import { HelpCircle, MessageSquare, Phone, FileText, ChevronRight } from "lucide-react";
const FAQS = [
  { q: "When will I receive my monthly benefit payment?", a: "Payments are processed on the 1st of every month and credited within 3 working days." },
  { q: "How is my employability score calculated?", a: "Score = Academic (40pts) + Skills/Certs (30pts) + Assessment (20pts) + Profile (10pts)." },
  { q: "How do I update my bank account?", a: "Go to Benefits → Bank Account Details → Edit. Changes take 7 days to verify." },
  { q: "What happens when I get a job?", a: "Report employment within 7 days. Benefits automatically stop; T-GEIP verifies via EPFO." },
  { q: "Can I retake assessments?", a: "Yes, after 7 days from the previous attempt. Best score is considered." },
];
import { useState } from "react";
export default function HelpPage() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <div className="max-w-2xl mx-auto space-y-5">
      <h1 className="text-xl font-bold text-white">Help & Support</h1>
      <div className="grid grid-cols-3 gap-3">
        {[
          { icon: Phone, label: "Helpline", val: "1800-599-0019", color: "#14b8a6" },
          { icon: MessageSquare, label: "Live Chat", val: "Available 9AM–6PM", color: "#6470f3" },
          { icon: FileText, label: "Email", val: "support@tgeip.gov.in", color: "#f59e0b" },
        ].map((c, i) => {
          const Icon = c.icon;
          return (
            <div key={i} className="card p-4 text-center">
              <Icon className="w-5 h-5 mx-auto mb-2" style={{ color: c.color }} />
              <div className="text-xs font-semibold text-white">{c.label}</div>
              <div className="text-[11px] text-slate-400 mt-0.5">{c.val}</div>
            </div>
          );
        })}
      </div>
      <div className="card p-5">
        <h2 className="font-semibold text-white text-sm mb-4">Frequently Asked Questions</h2>
        <div className="space-y-2">
          {FAQS.map((faq, i) => (
            <div key={i} className="border border-white/5 rounded-xl overflow-hidden">
              <button className="w-full flex items-center justify-between p-4 text-left" onClick={() => setOpen(open === i ? null : i)}>
                <span className="text-sm font-medium text-slate-200">{faq.q}</span>
                <ChevronRight className={`w-4 h-4 text-slate-400 transition-transform flex-shrink-0 ml-2 ${open === i ? "rotate-90" : ""}`} />
              </button>
              {open === i && <div className="px-4 pb-4 text-sm text-slate-400 leading-relaxed">{faq.a}</div>}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
