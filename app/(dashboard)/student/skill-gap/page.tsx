"use client";

import React, { useState, useTransition } from "react";
import { motion } from "framer-motion";
import { Target, AlertTriangle, CheckCircle2, TrendingUp, Loader2, ChevronRight } from "lucide-react";
import { analyzeSkillGap, type SkillGapResult } from "@/actions/ai-analysis";

// Mock student ID for demo purposes. In reality, this comes from the server component.
const DEMO_STUDENT_ID = "demo-student-id";

export default function SkillGapPage() {
  const [targetRoles, setTargetRoles] = useState<string[]>(["Full Stack Developer", "Backend Developer"]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [results, setResults] = useState<SkillGapResult[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = async () => {
    setIsAnalyzing(true);
    setError(null);
    try {
      // In a real app, we'd pass the actual student ID from the server component
      const data = await analyzeSkillGap(DEMO_STUDENT_ID, targetRoles);
      setResults(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to analyze skill gaps");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const toggleRole = (role: string) => {
    setTargetRoles(prev => 
      prev.includes(role) ? prev.filter(r => r !== role) : [...prev, role]
    );
    setResults(null); // Reset results when roles change
  };

  const availableRoles = [
    "Full Stack Developer",
    "Backend Developer",
    "Frontend Developer",
    "Data Analyst",
    "DevOps Engineer",
    "QA Engineer",
  ];

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      <div>
        <h1 className="text-3xl font-bold text-white tracking-tight flex items-center gap-3">
          <Target className="w-8 h-8 text-brand-400" />
          Skill Gap Analysis
        </h1>
        <p className="text-zinc-400 mt-1">Compare your current skills against industry requirements for your target roles.</p>
      </div>

      {/* Role Selection */}
      <div className="glass-card p-6">
        <h3 className="text-sm font-semibold text-zinc-300 mb-4 uppercase tracking-wider">Select Target Roles</h3>
        <div className="flex flex-wrap gap-3">
          {availableRoles.map((role) => {
            const isSelected = targetRoles.includes(role);
            return (
              <button
                key={role}
                onClick={() => toggleRole(role)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 flex items-center gap-2 ${
                  isSelected
                    ? "bg-brand-600 text-white shadow-lg shadow-brand-500/20"
                    : "bg-zinc-900 border border-zinc-800 text-zinc-400 hover:border-zinc-700 hover:text-zinc-200"
                }`}
              >
                {isSelected && <CheckCircle2 className="w-4 h-4" />}
                {role}
              </button>
            );
          })}
        </div>
        
        <button
          onClick={handleAnalyze}
          disabled={isAnalyzing || targetRoles.length === 0}
          className="mt-6 w-full md:w-auto px-6 py-2.5 bg-white text-zinc-950 text-sm font-semibold rounded-lg hover:bg-zinc-200 transition-colors flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isAnalyzing ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Analyzing Industry Requirements...
            </>
          ) : (
            <>
              <TrendingUp className="w-4 h-4" />
              Run Skill Gap Analysis
            </>
          )}
        </button>
      </div>

      {error && (
        <div className="p-4 rounded-xl border border-rose-500/20 bg-rose-500/10 text-rose-400 text-sm flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 shrink-0" />
          {error}
        </div>
      )}

      {/* Results */}
      {results && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          {results.map((result, index) => (
            <div key={index} className="glass-card p-6 border-l-4 border-l-brand-500">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                <div>
                  <h3 className="text-xl font-bold text-white">{result.targetRole}</h3>
                  <p className="text-sm text-zinc-400 mt-1">Industry standard comparison based on 2024-2025 market data.</p>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <p className="text-xs text-zinc-500 uppercase tracking-wider">Match Score</p>
                    <p className={`text-3xl font-bold ${
                      result.matchPercentage >= 80 ? "text-emerald-400" : 
                      result.matchPercentage >= 60 ? "text-amber-400" : "text-rose-400"
                    }`}>
                      {result.matchPercentage}%
                    </p>
                  </div>
                  <div className="w-16 h-16 relative">
                    <svg className="w-full h-full transform -rotate-90">
                      <circle cx="32" cy="32" r="28" stroke="#27272a" strokeWidth="6" fill="transparent" />
                      <circle 
                        cx="32" cy="32" r="28" 
                        stroke={result.matchPercentage >= 80 ? "#10b981" : result.matchPercentage >= 60 ? "#f59e0b" : "#f43f5e"} 
                        strokeWidth="6" 
                        fill="transparent" 
                        strokeDasharray={175.9} 
                        strokeDashoffset={175.9 - (175.9 * result.matchPercentage) / 100} 
                        strokeLinecap="round"
                      />
                    </svg>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="text-sm font-semibold text-rose-400 mb-3 flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4" /> Missing Critical Skills
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {result.missingSkills.map((skill, i) => (
                      <span key={i} className="px-3 py-1.5 bg-rose-500/10 border border-rose-500/20 rounded-lg text-xs font-medium text-rose-300">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-sm font-semibold text-emerald-400 mb-3 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4" /> Recommended Next Steps
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {result.recommendedSkills.map((skill, i) => (
                      <span key={i} className="px-3 py-1.5 bg-emerald-500/10 border border-emerald-500/20 rounded-lg text-xs font-medium text-emerald-300 flex items-center gap-1.5">
                        <TrendingUp className="w-3 h-3" /> {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-zinc-800">
                <h4 className="text-sm font-semibold text-zinc-300 mb-3">Role Compatibility Scores</h4>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {Object.entries(result.roleCompatibility).map(([role, score]) => (
                    <div key={role} className="p-3 bg-zinc-950/50 rounded-lg border border-zinc-800">
                      <p className="text-xs text-zinc-500 mb-1">{role}</p>
                      <div className="flex items-center gap-2">
                        <div className="flex-1 h-1.5 bg-zinc-800 rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-brand-500 rounded-full" 
                            style={{ width: `${score}%` }} 
                          />
                        </div>
                        <span className="text-xs font-bold text-white">{score}%</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      )}
    </div>
  );
}