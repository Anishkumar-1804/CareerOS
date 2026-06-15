"use client";

import { motion } from "framer-motion";
import { 
  TrendingUp, 
  Briefcase, 
  FileText, 
  Target,
  ChevronRight,
  Sparkles,
  AlertTriangle,
  CheckCircle2,
  BrainCircuit,
  ShieldAlert
} from "lucide-react";
import { 
  ResponsiveContainer, 
  RadarChart, 
  PolarGrid, 
  PolarAngleAxis, 
  PolarRadiusAxis, 
  Radar, 
  Tooltip 
} from "recharts";
import { useState } from "react";
import { EditProfileModal } from "@/components/shared/edit-profile-modal";

interface StudentData {
  name: string;
  role: string;
  department: string;
  cgpa: number;
  graduationYear: number;
  readinessScore: number;
  readinessLevel: string;
  hiringProbability: number;
  skills: { category: string; value: number }[];
}

export default function StudentDashboardClient({ initialData }: { initialData: StudentData }) {
  const [showRecruiterMode, setShowRecruiterMode] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  const ReadinessGauge = ({ score, level }: { score: number; level: string }) => {
    const getColor = (l: string) => {
      if (l === "EXCELLENT" || l === "PLACEMENT_READY") return "#10b981";
      if (l === "IMPROVING") return "#f59e0b";
      return "#f43f5e";
    };
    const color = getColor(level);
    const circumference = 2 * Math.PI * 40;
    const strokeDashoffset = circumference - (score / 100) * circumference;

    return (
      <div className="flex flex-col items-center justify-center p-6">
        <div className="relative flex items-center justify-center">
          <svg className="transform -rotate-90 w-32 h-32">
            <circle cx="64" cy="64" r="40" stroke="currentColor" strokeWidth="8" fill="transparent" className="text-zinc-800" />
            <motion.circle
              cx="64" cy="64" r="40" stroke={color} strokeWidth="8" fill="transparent"
              strokeDasharray={circumference}
              initial={{ strokeDashoffset: circumference }}
              animate={{ strokeDashoffset }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              strokeLinecap="round"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <motion.span className="text-3xl font-bold text-white leading-none" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
              {score}
            </motion.span>
            <span className="text-[10px] font-medium text-zinc-400 uppercase tracking-wider mt-1">Score</span>
          </div>
        </div>
        <motion.div 
          className="mt-6 px-3 py-1 rounded-full text-xs font-semibold border"
          style={{ borderColor: `${color}40`, backgroundColor: `${color}15`, color }}
          initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.8 }}
        >
          {level.replace("_", " ")}
        </motion.div>
      </div>
    );
  };

  const MetricCard = ({ title, value, subtext, icon: Icon, trend }: any) => (
    <motion.div whileHover={{ y: -2 }} className="bg-zinc-900/50 backdrop-blur-xl border border-zinc-800 rounded-2xl p-5 flex flex-col justify-between h-full">
      <div className="flex items-start justify-between mb-4">
        <div className="p-2 bg-zinc-800/50 rounded-lg"><Icon className="w-5 h-5 text-zinc-300" /></div>
        {trend && <span className={`text-xs font-medium flex items-center gap-1 ${trend > 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
          <TrendingUp className={`w-3 h-3 ${trend < 0 && 'rotate-180'}`} />{Math.abs(trend)}%
        </span>}
      </div>
      <div>
        <h3 className="text-2xl font-semibold text-white mb-1">{value}</h3>
        <p className="text-sm text-zinc-400">{title}</p>
        {subtext && <p className="text-xs text-zinc-500 mt-2">{subtext}</p>}
      </div>
    </motion.div>
  );

  return (
    <div className="space-y-8">
      <EditProfileModal 
        isOpen={isEditModalOpen} 
        onClose={() => setIsEditModalOpen(false)} 
        studentName={initialData.name} 
      />
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">{initialData.name}</h1>
          <p className="text-zinc-400 mt-1">{initialData.role} • {initialData.department} • Class of {initialData.graduationYear}</p>
        </div>
        <div className="flex gap-3">
          <button 
            onClick={() => setIsEditModalOpen(true)}
            className="px-4 py-2 bg-zinc-900 border border-zinc-800 rounded-lg text-sm font-medium text-zinc-300 hover:bg-zinc-800 transition-colors"
          >
            Edit Profile
          </button>
          <button 
            onClick={() => alert("Resume download feature will connect to Cloudinary/S3 in production.")}
            className="px-4 py-2 bg-white text-zinc-950 rounded-lg text-sm font-semibold hover:bg-zinc-200 transition-colors flex items-center gap-2"
          >
            <FileText className="w-4 h-4" /> Download Resume
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="lg:col-span-1 bg-zinc-900/50 backdrop-blur-xl border border-zinc-800 rounded-2xl flex flex-col items-center justify-center">
          <ReadinessGauge score={initialData.readinessScore} level={initialData.readinessLevel} />
        </div>
        <MetricCard title="Hiring Probability" value={`${(initialData.hiringProbability * 100).toFixed(0)}%`} subtext="Based on current market trends" icon={Target} trend={5.2} />
        <MetricCard title="Profile Completeness" value={`${initialData.skills.find((s: any) => s.category === "Profile")?.value || 95}%`} subtext="Add cloud certifications to reach 100%" icon={Briefcase} trend={2.1} />
        <MetricCard title="ATS Resume Score" value={`${initialData.skills.find((s: any) => s.category === "Resume")?.value || 88}/100`} subtext="Top 15% of peers in department" icon={FileText} trend={-1.5} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-zinc-900/50 backdrop-blur-xl border border-zinc-800 rounded-2xl p-6">
          <h3 className="text-lg font-semibold text-white mb-6">Employability Skill Matrix</h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="80%" data={initialData.skills}>
                <PolarGrid stroke="#3f3f46" />
                <PolarAngleAxis dataKey="category" tick={{ fill: '#a1a1aa', fontSize: 12 }} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fill: '#71717a', fontSize: 10 }} />
                <Radar name="Student" dataKey="value" stroke="#818cf8" strokeWidth={2} fill="#818cf8" fillOpacity={0.3} />
                <Tooltip contentStyle={{ backgroundColor: '#18181b', borderColor: '#27272a', borderRadius: '8px', color: '#fff' }} itemStyle={{ color: '#818cf8' }} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-zinc-900/50 backdrop-blur-xl border border-zinc-800 rounded-2xl p-6">
          <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-indigo-400" /> AI Action Plan
          </h3>
          <div className="space-y-4">
            {[
              { title: "Complete AWS Cloud Practitioner", priority: "HIGH", type: "Certification" },
              { title: "Build a full-stack SaaS project", priority: "HIGH", type: "Project" },
              { title: "Practice System Design interviews", priority: "MEDIUM", type: "Interview" }
            ].map((rec, idx) => (
              <div key={idx} className="flex items-start gap-3 p-3 rounded-lg bg-zinc-950/50 border border-zinc-800/50 hover:border-zinc-700 transition-colors cursor-pointer group">
                <div className={`mt-1 w-2 h-2 rounded-full ${rec.priority === "HIGH" ? "bg-rose-500" : "bg-amber-500"}`} />
                <div className="flex-1">
                  <p className="text-sm font-medium text-zinc-200 group-hover:text-white transition-colors">{rec.title}</p>
                  <span className="text-xs text-zinc-500">{rec.type}</span>
                </div>
                <ChevronRight className="w-4 h-4 text-zinc-600 group-hover:text-zinc-400" />
              </div>
            ))}
          </div>
          <button className="w-full mt-4 py-2 text-sm font-medium text-indigo-400 hover:text-indigo-300 transition-colors border border-indigo-500/20 rounded-lg hover:bg-indigo-500/10">
            View Full 120-Day Roadmap
          </button>
        </div>
      </div>

      <div className="mt-6">
        <button
          onClick={() => setShowRecruiterMode(!showRecruiterMode)}
          className={`w-full flex items-center justify-between p-4 rounded-xl border transition-all duration-300 ${
            showRecruiterMode ? "bg-indigo-500/10 border-indigo-500/30 shadow-[0_0_30px_-5px_rgba(99,102,241,0.3)]" : "bg-zinc-900/50 border-zinc-800 hover:border-zinc-700"
          }`}
        >
          <div className="flex items-center gap-3">
            <div className={`p-2 rounded-lg ${showRecruiterMode ? "bg-indigo-500 text-white" : "bg-zinc-800 text-zinc-400"}`}>
              <BrainCircuit className="w-5 h-5" />
            </div>
            <div className="text-left">
              <h3 className="text-sm font-semibold text-white">Recruiter Perspective Mode</h3>
              <p className="text-xs text-zinc-400">AI-powered evaluation of this candidate</p>
            </div>
          </div>
          <ChevronRight className={`w-5 h-5 text-zinc-500 transition-transform duration-300 ${showRecruiterMode ? "rotate-90" : ""}`} />
        </button>

        {showRecruiterMode && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} className="overflow-hidden mt-4">
            <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-6 space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-zinc-800">
                <div>
                  <h4 className="text-lg font-semibold text-white flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-indigo-400" /> Strong Hire for Mid-Level Roles
                  </h4>
                  <p className="text-sm text-zinc-400 mt-1">Confidence Score: <span className="text-indigo-400 font-medium">88%</span></p>
                </div>
                <div className="px-4 py-2 bg-indigo-500/10 border border-indigo-500/20 rounded-lg">
                  <span className="text-xs font-semibold text-indigo-300 uppercase tracking-wider">AI Review</span>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <h5 className="text-sm font-medium text-emerald-400 flex items-center gap-2"><CheckCircle2 className="w-4 h-4" /> Strengths</h5>
                  <ul className="space-y-2">
                    {["Exceptional project portfolio with production-grade applications.", "Strong foundation in React and Node.js ecosystems.", "High profile completeness indicates proactiveness."].map((item, idx) => (
                      <li key={idx} className="text-sm text-zinc-300 flex items-start gap-2">
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />{item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="space-y-3">
                  <h5 className="text-sm font-medium text-amber-400 flex items-center gap-2"><AlertTriangle className="w-4 h-4" /> Concerns & Risks</h5>
                  <ul className="space-y-2">
                    {["Lacks cloud deployment experience (AWS/GCP).", "No formal certifications to validate advanced skills."].map((item, idx) => (
                      <li key={idx} className="text-sm text-zinc-300 flex items-start gap-2">
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0" />{item}
                      </li>
                    ))}
                    <li className="text-sm text-zinc-300 flex items-start gap-2 mt-3 pt-3 border-t border-zinc-800">
                      <ShieldAlert className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                      <span className="text-rose-300/80">Risks: Missing System Design knowledge, Limited open-source contributions</span>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="bg-zinc-900/50 rounded-lg p-4 border border-zinc-800">
                <h5 className="text-sm font-medium text-zinc-200 mb-2">Final Recommendation</h5>
                <p className="text-sm text-zinc-400 leading-relaxed">Recommend for Full Stack Developer or Software Engineer roles. Suggest 30-day upskilling in Cloud fundamentals before final interviews.</p>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
