"use client";

import { motion } from "framer-motion";

interface ReadinessGaugeProps {
  score: number;
  level: string;
}

export function ReadinessGauge({ score, level }: ReadinessGaugeProps) {
  const getColor = (l: string) => {
    if (l === "EXCELLENT" || l === "PLACEMENT_READY") return "#10b981";
    if (l === "IMPROVING") return "#f59e0b";
    return "#f43f5e";
  };

  const color = getColor(level);
  const circumference = 2 * Math.PI * 40;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  return (
    <div className="flex flex-col items-center justify-center p-4">
      <div className="relative flex items-center justify-center">
        <svg className="transform -rotate-90 w-36 h-36">
          <circle
            cx="72"
            cy="72"
            r="40"
            stroke="currentColor"
            strokeWidth="8"
            fill="transparent"
            className="text-zinc-800"
          />
          <motion.circle
            cx="72"
            cy="72"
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
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <motion.span 
            className="text-4xl font-bold text-white leading-none"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            {score}
          </motion.span>
          <span className="text-xs font-medium text-zinc-400 uppercase tracking-wider mt-1">Score</span>
        </div>
      </div>
      <motion.div 
        className="mt-4 px-4 py-1.5 rounded-full text-xs font-semibold border"
        style={{ borderColor: `${color}40`, backgroundColor: `${color}15`, color }}
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.8 }}
      >
        {level.replace("_", " ")}
      </motion.div>
    </div>
  );
}