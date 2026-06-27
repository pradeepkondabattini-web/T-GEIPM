"use client";

import { useState, useEffect, useRef } from "react";
import { Clock, ChevronRight, CheckCircle2, AlertCircle, Play, Pause } from "lucide-react";
import { toast } from "sonner";

const ASSESSMENTS = [
  { id: "asmnt_001", name: "General Aptitude Test", category: "APTITUDE", duration_mins: 60, total_marks: 100, pass_marks: 40, description: "Tests numerical, verbal, and logical reasoning abilities.", questions_count: 50 },
  { id: "asmnt_002", name: "English Communication Skills", category: "LANGUAGE", duration_mins: 45, total_marks: 100, pass_marks: 50, description: "Tests written comprehension and English language skills.", questions_count: 40 },
  { id: "asmnt_003", name: "Domain Knowledge — IT", category: "DOMAIN", duration_mins: 60, total_marks: 100, pass_marks: 50, description: "Core computer science and information technology concepts.", questions_count: 50 },
  { id: "asmnt_004", name: "Personality Assessment", category: "PERSONALITY", duration_mins: 30, total_marks: 100, pass_marks: 0, description: "Work style and personality evaluation for job matching.", questions_count: 30 },
  { id: "asmnt_005", name: "Digital Literacy Test", category: "DIGITAL", duration_mins: 30, total_marks: 100, pass_marks: 40, description: "Basic computer and internet skills assessment.", questions_count: 30 },
];

const COMPLETED = ["asmnt_001", "asmnt_002"];
const SCORES = { asmnt_001: 76, asmnt_002: 84 };

const SAMPLE_QUESTIONS = [
  { id: 1, text: "A train travels 360 km in 4 hours. What is its speed in m/s?", options: ["25 m/s", "90 m/s", "100 m/s", "36 m/s"], correct: 0, category: "Numerical" },
  { id: 2, text: "If all roses are flowers and some flowers fade quickly, which conclusion is definitely true?", options: ["All roses fade quickly", "Some roses may fade quickly", "No roses fade quickly", "Roses never fade"], correct: 1, category: "Logical" },
  { id: 3, text: "Find the missing number: 2, 6, 12, 20, ?", options: ["26", "28", "30", "32"], correct: 2, category: "Numerical" },
  { id: 4, text: "Choose the word most opposite in meaning to 'Exacerbate':", options: ["Worsen", "Alleviate", "Amplify", "Intensify"], correct: 1, category: "Verbal" },
  { id: 5, text: "A bag contains 5 red, 3 blue, and 2 green balls. Probability of picking blue?", options: ["3/10", "1/3", "3/8", "1/5"], correct: 0, category: "Numerical" },
];

export default function AssessmentsPage() {
  const [activeAssessment, setActiveAssessment] = useState<typeof ASSESSMENTS[0] | null>(null);
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [timeLeft, setTimeLeft] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (activeAssessment && !submitted) {
      setTimeLeft(activeAssessment.duration_mins * 60);
      timerRef.current = setInterval(() => {
        setTimeLeft(t => {
          if (t <= 1) { clearInterval(timerRef.current!); handleSubmit(); return 0; }
          return t - 1;
        });
      }, 1000);
    }
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [activeAssessment]);

  const handleSubmit = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    let correct = 0;
    SAMPLE_QUESTIONS.forEach(q => { if (answers[q.id] === q.correct) correct++; });
    const finalScore = Math.round((correct / SAMPLE_QUESTIONS.length) * 100);
    setScore(finalScore);
    setSubmitted(true);
    toast.success(`Assessment submitted! Score: ${finalScore}/100`);
  };

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60).toString().padStart(2, "0");
    const s = (secs % 60).toString().padStart(2, "0");
    return `${m}:${s}`;
  };

  if (activeAssessment && !submitted) {
    const q = SAMPLE_QUESTIONS[currentQ];
    const timePct = (timeLeft / (activeAssessment.duration_mins * 60)) * 100;
    const isLow = timeLeft < 300;

    return (
      <div className="max-w-3xl mx-auto space-y-4">
        {/* Assessment Header */}
        <div className="card p-4 flex items-center justify-between">
          <div>
            <div className="font-semibold text-white">{activeAssessment.name}</div>
            <div className="text-xs text-slate-400">Question {currentQ + 1} of {SAMPLE_QUESTIONS.length}</div>
          </div>
          <div className={`flex items-center gap-2 text-lg font-bold font-mono ${isLow ? "text-red-400 animate-pulse" : "text-white"}`}>
            <Clock className={`w-5 h-5 ${isLow ? "text-red-400" : "text-slate-400"}`} />
            {formatTime(timeLeft)}
          </div>
        </div>

        {/* Progress */}
        <div className="progress-bar h-2">
          <div className="progress-fill" style={{ width: `${((currentQ + 1) / SAMPLE_QUESTIONS.length) * 100}%` }} />
        </div>

        {/* Question Card */}
        <div className="card p-6 animate-slide-up">
          <div className="flex items-center gap-2 mb-4">
            <span className="badge badge-brand text-[10px]">{q.category}</span>
            <span className="text-xs text-slate-500">Question {currentQ + 1}</span>
          </div>
          <h2 className="text-base font-semibold text-white mb-6 leading-relaxed">{q.text}</h2>
          <div className="space-y-3">
            {q.options.map((opt, i) => (
              <button key={i} onClick={() => setAnswers(a => ({ ...a, [q.id]: i }))}
                className={`w-full text-left p-4 rounded-xl border transition-all font-medium text-sm ${
                  answers[q.id] === i
                    ? "border-indigo-500 bg-indigo-500/10 text-indigo-300"
                    : "border-white/8 bg-white/2 text-slate-300 hover:border-indigo-500/30 hover:bg-indigo-500/5"
                }`}>
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full text-xs font-bold mr-3"
                  style={{ background: answers[q.id] === i ? "rgba(100,112,243,0.3)" : "rgba(255,255,255,0.05)" }}>
                  {String.fromCharCode(65 + i)}
                </span>
                {opt}
              </button>
            ))}
          </div>
        </div>

        {/* Navigation */}
        <div className="flex gap-3">
          <button disabled={currentQ === 0} onClick={() => setCurrentQ(q => q - 1)} className="btn btn-ghost flex-1" >← Previous</button>
          {currentQ < SAMPLE_QUESTIONS.length - 1 ? (
            <button onClick={() => setCurrentQ(q => q + 1)} className="btn btn-primary flex-1">
              Next Question →
            </button>
          ) : (
            <button onClick={handleSubmit} className="btn btn-primary flex-1"
              style={{ background: "linear-gradient(135deg, #14b8a6, #0d9488)" }}>
              Submit Assessment ✓
            </button>
          )}
        </div>

        {/* Question Nav */}
        <div className="card p-3">
          <div className="text-[11px] text-slate-500 mb-2">Question Navigator</div>
          <div className="flex flex-wrap gap-1.5">
            {SAMPLE_QUESTIONS.map((_, i) => (
              <button key={i} onClick={() => setCurrentQ(i)}
                className={`w-8 h-8 rounded-lg text-xs font-bold transition-all ${
                  i === currentQ ? "bg-indigo-500 text-white" :
                  answers[i + 1] !== undefined ? "bg-teal-500/20 text-teal-400 border border-teal-500/30" :
                  "bg-white/5 text-slate-400 hover:bg-white/10"
                }`}>
                {i + 1}
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (submitted && activeAssessment) {
    const passed = score >= activeAssessment.pass_marks;
    return (
      <div className="max-w-xl mx-auto">
        <div className="card p-8 text-center animate-slide-up">
          <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 ${passed ? "bg-teal-500/20" : "bg-red-500/20"}`}>
            {passed ? <CheckCircle2 className="w-8 h-8 text-teal-400" /> : <AlertCircle className="w-8 h-8 text-red-400" />}
          </div>
          <h2 className="text-xl font-bold text-white mb-1">Assessment {passed ? "Passed!" : "Not Passed"}</h2>
          <p className="text-slate-400 text-sm mb-6">{activeAssessment.name}</p>
          <div className="text-6xl font-bold mb-2" style={{ color: passed ? "#14b8a6" : "#ef4444" }}>{score}</div>
          <div className="text-slate-400 text-sm mb-6">out of 100 · Pass mark: {activeAssessment.pass_marks}</div>
          <div className="p-3 rounded-lg text-sm mb-6" style={{ background: passed ? "rgba(20,184,166,0.1)" : "rgba(239,68,68,0.1)", color: passed ? "#2dd4bf" : "#f87171" }}>
            {passed ? "🎉 Your employability score will be updated shortly." : "You can retake after 7 days. Consider reviewing the topic."}
          </div>
          <button onClick={() => { setActiveAssessment(null); setSubmitted(false); setCurrentQ(0); setAnswers({}); }}
            className="btn btn-primary w-full">
            Back to Assessments
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-5">
      <div>
        <h1 className="text-xl font-bold text-white">Assessment Center</h1>
        <p className="text-sm text-slate-400">Complete assessments to improve your employability score</p>
      </div>

      {/* Score Impact Banner */}
      <div className="p-4 rounded-xl border border-indigo-500/20 bg-indigo-500/5 flex items-center justify-between">
        <div>
          <div className="font-semibold text-indigo-300 text-sm">Assessment Score Impact</div>
          <div className="text-xs text-slate-400 mt-0.5">Assessment results contribute 20 points to your 100-point employability score.</div>
        </div>
        <div className="text-2xl font-bold text-indigo-400">14/20</div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {ASSESSMENTS.map(asmnt => {
          const completed = COMPLETED.includes(asmnt.id);
          const score = SCORES[asmnt.id as keyof typeof SCORES];
          return (
            <div key={asmnt.id} className="card p-5">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <div className="font-semibold text-white">{asmnt.name}</div>
                  <span className={`badge text-[10px] mt-1 ${asmnt.category === "APTITUDE" ? "badge-brand" : asmnt.category === "DOMAIN" ? "badge-teal" : asmnt.category === "LANGUAGE" ? "badge-yellow" : "badge-gray"}`}>
                    {asmnt.category}
                  </span>
                </div>
                {completed && (
                  <div className="text-right">
                    <div className="text-2xl font-bold text-teal-400">{score}</div>
                    <div className="text-[10px] text-slate-500">/100</div>
                  </div>
                )}
              </div>
              <p className="text-xs text-slate-400 mb-4 leading-relaxed">{asmnt.description}</p>
              <div className="flex items-center gap-4 text-xs text-slate-500 mb-4">
                <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {asmnt.duration_mins} mins</span>
                <span>{asmnt.questions_count} questions</span>
                <span>Pass: {asmnt.pass_marks}/100</span>
              </div>
              {completed ? (
                <div className="flex items-center gap-2">
                  <div className="progress-bar flex-1">
                    <div className="progress-fill" style={{ width: `${score}%` }} />
                  </div>
                  <span className="badge badge-green text-[10px]">Completed</span>
                </div>
              ) : (
                <button onClick={() => { setActiveAssessment(asmnt); setCurrentQ(0); setAnswers({}); setSubmitted(false); }}
                  className="btn btn-primary w-full">
                  <Play className="w-4 h-4" /> Start Assessment
                </button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
