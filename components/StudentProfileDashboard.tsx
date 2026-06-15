"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  TrendingUp, 
  AlertTriangle, 
  CheckCircle2, 
  Briefcase, 
  FileText, 
  Target,
  ChevronRight,
  Sparkles,
  ShieldAlert,
  BrainCircuit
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
import { EditProfileModal } from "./shared/edit-profile-modal";

// --- Types ---
type ReadinessLevel = "EXCELLENT" | "PLACEMENT_READY" | "IMPROVING" | "NEEDS_ATTENTION" | "HIGH_RISK";

interface StudentData {
  name: string;
  role: string;
  department: string;
  cgpa: number;
  graduationYear: number;
  readinessScore: number;
  readinessLevel: ReadinessLevel;
  hiringProbability: number;
  skills: { category: string; value: number }[];
}

// --- Mock Data ---
const mockStudent: StudentData = {
  name: "Aarav Sharma",
  role: "Computer Science Engineering",
  department: "School of Technology",
  cgpa: 8.4,
  graduationYear: 2025,
  readinessScore: 78,
  readinessLevel: "PLACEMENT_READY",
  hiringProbability: 0.82,
  skills: [
    { category: "Technical", value: 85 },
    { category: "Projects", value: 70 },
    { category: "Resume", value: 90 },
    { category: "Communication", value: 75 },
    { category: "Certifications", value: 60 },
    { category: "Profile", value: 95 },
  ],
};

const recruiterInsights = {
  verdict: "Strong Hire for Mid-Level Roles",
  confidence: 88,
  strengths: [
    "Exceptional project portfolio with 3 production-grade applications.",
    "Strong foundation in React and Node.js ecosystems.",
    "High profile completeness indicates proactiveness."
  ],
  concerns: [
    "Lacks cloud deployment experience (AWS/GCP).",
    "No formal certifications to validate advanced skills.",
    "Communication score could be higher for client-facing roles."
  ],
  riskFactors: ["Missing System Design knowledge", "Limited open-source contributions"],
  finalRecommendation: "Recommend for Full Stack Developer or Software Engineer roles. Suggest 30-day upskilling in Cloud fundamentals before final interviews."
};

// --- Components ---

const ReadinessGauge = ({ score, level }: { score: number; level: ReadinessLevel }) => {
  const getColor = (l: ReadinessLevel) => {
    switch (l) {
      case "EXCELLENT": return "#10b981"; // emerald-500
      case "PLACEMENT_READY": return "#3b82f6"; // blue-500
      case "IMPROVING": return "#f59e0b"; // amber-500
      case "NEEDS_ATTENTION": return "#f97316"; // orange-500
      case "HIGH_RISK": return "#ef4444"; // red-500
      default: return "#6b7280";
    }
  };

  const color = getColor(level);
  const circumference = 2 * Math.PI * 40;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  return (
    <div className="relative flex flex-col items-center justify-center p-6">
      <svg className="transform -rotate-90 w-32 h-32">
        <circle
          cx="64"
          cy="64"
          r="40"
          stroke="currentColor"
          strokeWidth="8"
          fill="transparent"
          className="text-zinc-800"
        />
        <motion.circle
          cx="64"
          cy="64"
          r="40"
          stroke={color}
          strokeWidth="8"
          fill="transparent"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          strokeLinecap="round"
        />
      </svg>
      <div className="absolute flex flex-col items-center justify-center inset-0 top-1">
        <motion.span 
          className="text-3xl font-bold text-white leading-none"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          {score}
        </motion.span>
        <span className="text-[10px] font-medium text-zinc-400 uppercase tracking-wider mt-1">Score</span>
      </div>
      <motion.div 
        className="mt-6 px-3 py-1 rounded-full text-xs font-semibold border"
        style={{ borderColor: `${color}40`, backgroundColor: `${color}15`, color }}
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.8 }}
      >
        {level.replace("_", " ")}
      </motion.div>
    </div>
  );
};

const MetricCard = ({ title, value, subtext, icon: Icon, trend }: any) => (
  <motion.div 
    whileHover={{ y: -2 }}
    className="bg-zinc-900/50 backdrop-blur-xl border border-zinc-800 rounded-2xl p-5 flex flex-col justify-between h-full"
  >
    <div className="flex items-start justify-between mb-4">
      <div className="p-2 bg-zinc-800/50 rounded-lg">
        <Icon className="w-5 h-5 text-zinc-300" />
      </div>
      {trend && (
        <span className={`text-xs font-medium flex items-center gap-1 ${trend > 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
          <TrendingUp className={`w-3 h-3 ${trend < 0 && 'rotate-180'}`} />
          {Math.abs(trend)}%
        </span>
      )}
    </div>
    <div>
      <h3 className="text-2xl font-semibold text-white mb-1">{value}</h3>
      <p className="text-sm text-zinc-400">{title}</p>
      {subtext && <p className="text-xs text-zinc-500 mt-2">{subtext}</p>}
    </div>
  </motion.div>
);

const RecruiterPerspectiveMode = () => {
  const [isActive, setIsActive] = useState(false);

  return (
    <div className="mt-6">
      <button
        onClick={() => setIsActive(!isActive)}
        className={`w-full flex items-center justify-between p-4 rounded-xl border transition-all duration-300 ${
          isActive 
            ? "bg-indigo-500/10 border-indigo-500/30 shadow-[0_0_30px_-5px_rgba(99,102,241,0.3)]" 
            : "bg-zinc-900/50 border-zinc-800 hover:border-zinc-700"
        }`}
      >
        <div className="flex items-center gap-3">
          <div className={`p-2 rounded-lg ${isActive ? "bg-indigo-500 text-white" : "bg-zinc-800 text-zinc-400"}`}>
            <BrainCircuit className="w-5 h-5" />
          </div>
          <div className="text-left">
            <h3 className="text-sm font-semibold text-white">Recruiter Perspective Mode</h3>
            <p className="text-xs text-zinc-400">AI-powered evaluation of this candidate</p>
          </div>
        </div>
        <ChevronRight className={`w-5 h-5 text-zinc-500 transition-transform duration-300 ${isActive ? "rotate-90" : ""}`} />
      </button>

      <AnimatePresence>
        {isActive && (
          <motion.div
            initial={{ opacity: 0, height: 0, marginTop: 0 }}
            animate={{ opacity: 1, height: "auto", marginTop: 16 }}
            exit={{ opacity: 0, height: 0, marginTop: 0 }}
            className="overflow-hidden"
          >
            <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-6 space-y-6">
              {/* Verdict Header */}
              <div className="flex items-center justify-between pb-4 border-b border-zinc-800">
                <div>
                  <h4 className="text-lg font-semibold text-white flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-indigo-400" />
                    {recruiterInsights.verdict}
                  </h4>
                  <p className="text-sm text-zinc-400 mt-1">Confidence Score: <span className="text-indigo-400 font-medium">{recruiterInsights.confidence}%</span></p>
                </div>
                <div className="px-4 py-2 bg-indigo-500/10 border border-indigo-500/20 rounded-lg">
                  <span className="text-xs font-semibold text-indigo-300 uppercase tracking-wider">AI Review</span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Strengths */}
                <div className="space-y-3">
                  <h5 className="text-sm font-medium text-emerald-400 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4" /> Strengths
                  </h5>
                  <ul className="space-y-2">
                    {recruiterInsights.strengths.map((item, idx) => (
                      <li key={idx} className="text-sm text-zinc-300 flex items-start gap-2">
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Concerns */}
                <div className="space-y-3">
                  <h5 className="text-sm font-medium text-amber-400 flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4" /> Concerns & Risks
                  </h5>
                  <ul className="space-y-2">
                    {recruiterInsights.concerns.map((item, idx) => (
                      <li key={idx} className="text-sm text-zinc-300 flex items-start gap-2">
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0" />
                        {item}
                      </li>
                    ))}
                    <li className="text-sm text-zinc-300 flex items-start gap-2 mt-3 pt-3 border-t border-zinc-800">
                      <ShieldAlert className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                      <span className="text-rose-300/80">Risks: {recruiterInsights.riskFactors.join(", ")}</span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Final Recommendation */}
              <div className="bg-zinc-900/50 rounded-lg p-4 border border-zinc-800">
                <h5 className="text-sm font-medium text-zinc-200 mb-2">Final Recommendation</h5>
                <p className="text-sm text-zinc-400 leading-relaxed">{recruiterInsights.finalRecommendation}</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default function StudentProfileDashboard() {
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 p-6 md:p-12 font-sans">
      <EditProfileModal 
        isOpen={isEditModalOpen} 
        onClose={() => setIsEditModalOpen(false)} 
        studentName={mockStudent.name} 
      />
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-white tracking-tight">{mockStudent.name}</h1>
            <p className="text-zinc-400 mt-1">{mockStudent.role} • {mockStudent.department} • Class of {mockStudent.graduationYear}</p>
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
              <FileText className="w-4 h-4" />
              Download Resume
            </button>
          </div>
        </div>

        {/* Top Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="lg:col-span-1 bg-zinc-900/50 backdrop-blur-xl border border-zinc-800 rounded-2xl flex flex-col items-center justify-center">
            <ReadinessGauge score={mockStudent.readinessScore} level={mockStudent.readinessLevel} />
          </div>
          <MetricCard 
            title="Hiring Probability" 
            value={`${(mockStudent.hiringProbability * 100).toFixed(0)}%`} 
            subtext="Based on current market trends"
            icon={Target}
            trend={5.2}
          />
          <MetricCard 
            title="Profile Completeness" 
            value="95%" 
            subtext="Add cloud certifications to reach 100%"
            icon={Briefcase}
            trend={2.1}
          />
          <MetricCard 
            title="ATS Resume Score" 
            value="88/100" 
            subtext="Top 15% of peers in department"
            icon={FileText}
            trend={-1.5}
          />
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Skills Radar */}
          <div className="lg:col-span-2 bg-zinc-900/50 backdrop-blur-xl border border-zinc-800 rounded-2xl p-6">
            <h3 className="text-lg font-semibold text-white mb-6">Employability Skill Matrix</h3>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="80%" data={mockStudent.skills}>
                  <PolarGrid stroke="#3f3f46" />
                  <PolarAngleAxis dataKey="category" tick={{ fill: '#a1a1aa', fontSize: 12 }} />
                  <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fill: '#71717a', fontSize: 10 }} />
                  <Radar
                    name="Student"
                    dataKey="value"
                    stroke="#818cf8"
                    strokeWidth={2}
                    fill="#818cf8"
                    fillOpacity={0.3}
                  />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#18181b', borderColor: '#27272a', borderRadius: '8px', color: '#fff' }}
                    itemStyle={{ color: '#818cf8' }}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* AI Recommendations */}
          <div className="bg-zinc-900/50 backdrop-blur-xl border border-zinc-800 rounded-2xl p-6">
            <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-indigo-400" />
              AI Action Plan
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

        {/* Recruiter Perspective Mode */}
        <RecruiterPerspectiveMode />
      </div>
    </div>
  );
}