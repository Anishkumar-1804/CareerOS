"use client";

import React, { useState, useTransition } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Map, Loader2, CheckCircle2, Target, Calendar, Award, Sparkles } from "lucide-react";
import { generateRoadmap, type RoadmapResult } from "@/actions/roadmap";

export default function RoadmapClient({ studentId }: { studentId: string }) {
  const [roadmap, setRoadmap] = useState<RoadmapResult | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [completedTasks, setCompletedTasks] = useState<Set<string>>(new Set());

  const handleGenerate = async () => {
    setIsGenerating(true);
    setError(null);
    try {
      const result = await generateRoadmap(studentId);
      setRoadmap(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to generate roadmap");
    } finally {
      setIsGenerating(false);
    }
  };

  const toggleTask = (taskId: string) => {
    const newCompleted = new Set(completedTasks);
    if (newCompleted.has(taskId)) {
      newCompleted.delete(taskId);
    } else {
      newCompleted.add(taskId);
    }
    setCompletedTasks(newCompleted);
  };

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight flex items-center gap-3">
            <Map className="w-8 h-8 text-brand-400" />
            Career Roadmap
          </h1>
          <p className="text-zinc-400 mt-1">Your personalized 120-day action plan to maximize placement readiness.</p>
        </div>
        {!roadmap && !isGenerating && (
          <button
            onClick={handleGenerate}
            className="px-5 py-2.5 bg-brand-600 hover:bg-brand-500 text-white text-sm font-semibold rounded-lg transition-colors flex items-center gap-2 shadow-lg shadow-brand-500/20"
          >
            <Sparkles className="w-4 h-4" />
            Generate AI Roadmap
          </button>
        )}
      </div>

      {error && (
        <div className="p-4 rounded-xl border border-rose-500/20 bg-rose-500/10 text-rose-400 text-sm flex items-center gap-2">
          <Target className="w-4 h-4 shrink-0" />
          {error}
        </div>
      )}

      <AnimatePresence mode="wait">
        {isGenerating && (
          <motion.div
            key="loading"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="glass-card p-12 flex flex-col items-center justify-center text-center"
          >
            <Loader2 className="w-12 h-12 text-brand-400 animate-spin mb-4" />
            <h3 className="text-xl font-semibold text-white mb-2">Analyzing Your Profile...</h3>
            <p className="text-zinc-400 max-w-md">AI is evaluating your skills, projects, and market trends to build a customized 120-day plan.</p>
          </motion.div>
        )}

        {roadmap && (
          <motion.div
            key="roadmap"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-8"
          >
            <div className="glass-card p-6 border-l-4 border-l-brand-500">
              <h3 className="text-sm font-semibold text-brand-300 uppercase tracking-wider mb-2">Expected Outcome</h3>
              <p className="text-lg text-zinc-200 leading-relaxed">{roadmap.expectedOutcome}</p>
            </div>

            <div className="relative">
              <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-zinc-800 hidden md:block" />

              <div className="space-y-6">
                {roadmap.roadmap.map((phase, index) => {
                  const phaseTasks = [
                    ...phase.learningGoals.map((g, i) => ({ id: `lg-${index}-${i}`, text: g, type: "Learning" })),
                    ...phase.projectMilestones.map((p, i) => ({ id: `pm-${index}-${i}`, text: p, type: "Project" })),
                    ...phase.certifications.filter(c => c !== "None").map((c, i) => ({ id: `cert-${index}-${i}`, text: c, type: "Certification" })),
                  ];

                  const completedInPhase = phaseTasks.filter(t => completedTasks.has(t.id)).length;
                  const progress = phaseTasks.length > 0 ? (completedInPhase / phaseTasks.length) * 100 : 0;

                  return (
                    <motion.div
                      key={phase.phase}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="relative md:pl-20"
                    >
                      <div className="hidden md:flex absolute left-0 top-6 w-16 h-16 rounded-full bg-zinc-900 border-2 border-zinc-800 items-center justify-center z-10">
                        <span className="text-sm font-bold text-brand-400">{index + 1}</span>
                      </div>

                      <div className="glass-card p-6">
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                          <div>
                            <span className="text-xs font-semibold text-brand-400 uppercase tracking-wider">{phase.phase}</span>
                            <h3 className="text-xl font-bold text-white mt-1">{phase.focus}</h3>
                          </div>
                          <div className="flex items-center gap-3">
                            <div className="text-right">
                              <span className="text-sm font-semibold text-white">{Math.round(progress)}%</span>
                              <p className="text-xs text-zinc-500">Completed</p>
                            </div>
                            <div className="w-12 h-12 relative">
                              <svg className="w-full h-full transform -rotate-90">
                                <circle cx="24" cy="24" r="20" stroke="#27272a" strokeWidth="4" fill="transparent" />
                                <circle 
                                  cx="24" cy="24" r="20" 
                                  stroke="#818cf8" 
                                  strokeWidth="4" 
                                  fill="transparent" 
                                  strokeDasharray={125.6} 
                                  strokeDashoffset={125.6 - (125.6 * progress) / 100} 
                                  strokeLinecap="round"
                                  className="transition-all duration-500"
                                />
                              </svg>
                            </div>
                          </div>
                        </div>

                        <div className="space-y-3 mt-6">
                          {phaseTasks.map((task) => {
                            const isCompleted = completedTasks.has(task.id);
                            return (
                              <button
                                key={task.id}
                                onClick={() => toggleTask(task.id)}
                                className={`w-full flex items-start gap-3 p-3 rounded-lg border transition-all duration-200 text-left group ${
                                  isCompleted 
                                    ? "bg-emerald-500/5 border-emerald-500/20" 
                                    : "bg-zinc-950/30 border-zinc-800 hover:border-zinc-700"
                                }`}
                              >
                                <div className={`mt-0.5 shrink-0 w-5 h-5 rounded border flex items-center justify-center transition-colors ${
                                  isCompleted ? "bg-emerald-500 border-emerald-500" : "border-zinc-600 group-hover:border-zinc-500"
                                }`}>
                                  {isCompleted && <CheckCircle2 className="w-3.5 h-3.5 text-white" />}
                                </div>
                                <div className="flex-1">
                                  <p className={`text-sm font-medium transition-colors ${isCompleted ? "text-zinc-500 line-through" : "text-zinc-200"}`}>
                                    {task.text}
                                  </p>
                                  <span className={`text-[10px] uppercase tracking-wider font-semibold px-1.5 py-0.5 rounded mt-1 inline-block ${
                                    task.type === "Learning" ? "bg-blue-500/10 text-blue-400" :
                                    task.type === "Project" ? "bg-purple-500/10 text-purple-400" :
                                    "bg-amber-500/10 text-amber-400"
                                  }`}>
                                    {task.type}
                                  </span>
                                </div>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            <div className="glass-card p-6 border border-amber-500/20 bg-amber-500/5">
              <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                <Award className="w-5 h-5 text-amber-400" />
                Interview Preparation Focus
              </h3>
              <ul className="space-y-3">
                {roadmap.interviewPrep.map((tip, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-zinc-300">
                    <Calendar className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                    {tip}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}