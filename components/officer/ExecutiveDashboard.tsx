"use client";

import React from "react";
import { motion } from "framer-motion";
import { 
  Users, TrendingUp, AlertTriangle, Award, Search, Filter, 
  MoreHorizontal, ArrowUpRight, ArrowDownRight, Crown, Target 
} from "lucide-react";
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line, AreaChart, Area, ScatterChart, Scatter, ZAxis, Cell
} from "recharts";

// --- Mock Data ---
const departmentData = [
  { name: "Computer Science", ready: 85, atRisk: 12, avgScore: 82 },
  { name: "Electronics", ready: 68, atRisk: 25, avgScore: 71 },
  { name: "Mechanical", ready: 55, atRisk: 35, avgScore: 64 },
  { name: "Information Tech", ready: 78, atRisk: 18, avgScore: 76 },
];

const trendData = [
  { month: "Jan", readiness: 65, placements: 12 },
  { month: "Feb", readiness: 68, placements: 18 },
  { month: "Mar", readiness: 72, placements: 25 },
  { month: "Apr", readiness: 75, placements: 32 },
  { month: "May", readiness: 78, placements: 45 },
  { month: "Jun", readiness: 82, placements: 58 },
];

// Heatmap Data: Skills vs Departments (Mock)
const heatmapData = [
  { skill: "React", cs: 90, ece: 40, mech: 10, it: 85 },
  { skill: "Python", cs: 85, ece: 60, mech: 30, it: 80 },
  { skill: "AWS", cs: 70, ece: 50, mech: 20, it: 65 },
  { skill: "SQL", cs: 80, ece: 70, mech: 50, it: 75 },
];

const topStudents = [
  { rank: 1, name: "Aarav Sharma", dept: "Computer Science", score: 94, probability: 96 },
  { rank: 2, name: "Priya Singh", dept: "Information Tech", score: 91, probability: 93 },
  { rank: 3, name: "Rohan Mehta", dept: "Computer Science", score: 89, probability: 90 },
  { rank: 4, name: "Sneha Reddy", dept: "Electronics", score: 87, probability: 88 },
  { rank: 5, name: "Vikram Patel", dept: "Information Tech", score: 85, probability: 86 },
];

// --- Components ---

const StatCard = ({ title, value, change, changeType, icon: Icon, subtitle }: any) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className="glass-card p-6 hover:border-cosmic-purple/30 transition-all duration-300"
  >
    <div className="flex items-start justify-between mb-4">
      <div className="p-3 bg-space-800/80 rounded-xl border border-white/5">
        <Icon className="w-6 h-6 text-cosmic-purple" />
      </div>
      <div className={`flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-full ${
        changeType === "positive" ? "bg-success/10 text-success" : "bg-danger/10 text-danger"
      }`}>
        {changeType === "positive" ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
        {change}
      </div>
    </div>
    <h3 className="text-3xl font-bold text-white mb-1">{value}</h3>
    <p className="text-sm font-medium text-zinc-400">{title}</p>
    {subtitle && <p className="text-xs text-zinc-500 mt-2">{subtitle}</p>}
  </motion.div>
);

const HeatmapCell = ({ value }: { value: number }) => {
  const getColor = (v: number) => {
    if (v >= 80) return "bg-cosmic-purple/60 border-cosmic-purple/80";
    if (v >= 60) return "bg-cosmic-blue/40 border-cosmic-blue/60";
    if (v >= 40) return "bg-cosmic-cyan/20 border-cosmic-cyan/40";
    return "bg-space-800/50 border-white/5";
  };
  return (
    <div className={`flex items-center justify-center h-10 rounded-lg border text-xs font-semibold text-white transition-all ${getColor(value)}`}>
      {value}%
    </div>
  );
};

export default function ExecutiveDashboard() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">Institution Placement Health</h1>
          <p className="text-zinc-400 mt-1">Real-time employability intelligence across all departments.</p>
        </div>
        <div className="flex gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
            <input 
              type="text" 
              placeholder="Search students, departments..." 
              className="pl-9 pr-4 py-2 glass-input w-64"
            />
          </div>
          <button className="px-4 py-2 glass-card text-sm font-medium text-zinc-300 hover:text-white flex items-center gap-2">
            <Filter className="w-4 h-4" />
            Filters
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total Students" value="2,450" change="+12% vs last year" changeType="positive" icon={Users} subtitle="Across 4 departments" />
        <StatCard title="Placement Ready" value="1,680" change="+8.5% vs last month" changeType="positive" icon={Award} subtitle="68.5% of total cohort" />
        <StatCard title="At-Risk Students" value="342" change="-5% vs last month" changeType="positive" icon={AlertTriangle} subtitle="Requiring immediate intervention" />
        <StatCard title="Avg. Readiness Score" value="76.4" change="-1.2% vs last month" changeType="negative" icon={TrendingUp} subtitle="Target: 80.0+" />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Department Performance */}
        <div className="lg:col-span-2 glass-card p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-white">Department Readiness Distribution</h3>
          </div>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={departmentData} layout="vertical" margin={{ left: 20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#27272a" horizontal={false} />
                <XAxis type="number" domain={[0, 100]} tick={{ fill: '#71717a', fontSize: 12 }} />
                <YAxis dataKey="name" type="category" tick={{ fill: '#a1a1aa', fontSize: 12 }} width={100} />
                <Tooltip contentStyle={{ backgroundColor: '#0B0B14', borderColor: '#27272a', borderRadius: '8px', color: '#fff' }} />
                <Bar dataKey="ready" name="Ready (%)" fill="#8B5CF6" radius={[0, 4, 4, 0]} barSize={20} />
                <Bar dataKey="atRisk" name="At Risk (%)" fill="#EF4444" radius={[0, 4, 4, 0]} barSize={20} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Placement Trends */}
        <div className="glass-card p-6">
          <h3 className="text-lg font-semibold text-white mb-6">6-Month Placement Trend</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trendData}>
                <defs>
                  <linearGradient id="colorPlacements" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
                <XAxis dataKey="month" tick={{ fill: '#71717a', fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#71717a', fontSize: 12 }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ backgroundColor: '#0B0B14', borderColor: '#27272a', borderRadius: '8px', color: '#fff' }} />
                <Area type="monotone" dataKey="placements" stroke="#8B5CF6" strokeWidth={2} fillOpacity={1} fill="url(#colorPlacements)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Bottom Section: Heatmap & Leaderboard */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Skill Distribution Heatmap */}
        <div className="glass-card p-6">
          <h3 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
            <Target className="w-5 h-5 text-cosmic-cyan" />
            Skill Penetration Heatmap (%)
          </h3>
          <div className="space-y-4">
            <div className="grid grid-cols-5 gap-2 text-xs font-semibold text-zinc-500 uppercase tracking-wider text-center">
              <div className="text-left pl-2">Skill</div>
              <div>CSE</div>
              <div>ECE</div>
              <div>Mech</div>
              <div>IT</div>
            </div>
            {heatmapData.map((row, i) => (
              <div key={i} className="grid grid-cols-5 gap-2 items-center">
                <div className="text-sm font-medium text-zinc-300 pl-2">{row.skill}</div>
                <HeatmapCell value={row.cs} />
                <HeatmapCell value={row.ece} />
                <HeatmapCell value={row.mech} />
                <HeatmapCell value={row.it} />
              </div>
            ))}
          </div>
        </div>

        {/* Top Students Leaderboard */}
        <div className="glass-card p-6">
          <h3 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
            <Crown className="w-5 h-5 text-warning" />
            Top Performers Leaderboard
          </h3>
          <div className="space-y-3">
            {topStudents.map((student, i) => (
              <motion.div 
                key={student.rank}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="flex items-center justify-between p-3 rounded-xl bg-space-950/50 border border-white/5 hover:border-cosmic-purple/30 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                    student.rank === 1 ? "bg-warning/20 text-warning" :
                    student.rank === 2 ? "bg-zinc-400/20 text-zinc-300" :
                    student.rank === 3 ? "bg-orange-700/20 text-orange-400" :
                    "bg-space-800 text-zinc-500"
                  }`}>
                    {student.rank}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">{student.name}</p>
                    <p className="text-xs text-zinc-500">{student.dept}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-cosmic-purple">{student.score}</p>
                  <p className="text-[10px] text-zinc-500">Readiness</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}