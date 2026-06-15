"use client";

import React from "react";
import { motion } from "framer-motion";
import { 
  Users, 
  TrendingUp, 
  AlertTriangle, 
  Award, 
  Search,
  Filter,
  MoreHorizontal,
  ArrowUpRight,
  ArrowDownRight
} from "lucide-react";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  LineChart,
  Line,
  AreaChart,
  Area
} from "recharts";

// --- Mock Data ---
const departmentData = [
  { name: "Computer Science", ready: 85, atRisk: 12, avgScore: 82 },
  { name: "Electronics", ready: 68, atRisk: 25, avgScore: 71 },
  { name: "Mechanical", ready: 55, atRisk: 35, avgScore: 64 },
  { name: "Civil", ready: 45, atRisk: 40, avgScore: 58 },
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

const atRiskStudents = [
  { id: 1, name: "Rohan Mehta", dept: "Mechanical", cgpa: 6.2, score: 34, reason: "No projects, low CGPA" },
  { id: 2, name: "Priya Singh", dept: "Electronics", cgpa: 7.1, score: 42, reason: "Incomplete profile, no certifications" },
  { id: 3, name: "Amit Kumar", dept: "Civil", cgpa: 6.8, score: 38, reason: "Poor resume ATS score, weak skills" },
  { id: 4, name: "Sneha Reddy", dept: "Computer Science", cgpa: 7.5, score: 45, reason: "Lacks interview preparation" },
];

// --- Components ---

const StatCard = ({ title, value, change, changeType, icon: Icon, subtitle }: any) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className="bg-zinc-900/40 backdrop-blur-md border border-zinc-800/60 rounded-2xl p-6 hover:border-zinc-700 transition-all duration-300"
  >
    <div className="flex items-start justify-between mb-4">
      <div className="p-3 bg-zinc-800/50 rounded-xl border border-zinc-700/50">
        <Icon className="w-6 h-6 text-zinc-300" />
      </div>
      <div className={`flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-full ${
        changeType === "positive" ? "bg-emerald-500/10 text-emerald-400" : "bg-rose-500/10 text-rose-400"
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

const AtRiskRow = ({ student }: { student: any }) => (
  <motion.tr 
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    className="border-b border-zinc-800/50 hover:bg-zinc-800/30 transition-colors group"
  >
    <td className="py-4 px-4">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-full bg-zinc-800 flex items-center justify-center text-xs font-semibold text-zinc-300">
          {student.name.split(" ").map((n: string) => n[0]).join("")}
        </div>
        <div>
          <p className="text-sm font-medium text-zinc-200">{student.name}</p>
          <p className="text-xs text-zinc-500">{student.dept}</p>
        </div>
      </div>
    </td>
    <td className="py-4 px-4 text-sm text-zinc-400">{student.cgpa}</td>
    <td className="py-4 px-4">
      <div className="flex items-center gap-2">
        <div className="w-16 h-1.5 bg-zinc-800 rounded-full overflow-hidden">
          <div 
            className="h-full bg-rose-500 rounded-full" 
            style={{ width: `${student.score}%` }}
          />
        </div>
        <span className="text-xs font-medium text-rose-400">{student.score}</span>
      </div>
    </td>
    <td className="py-4 px-4 text-sm text-zinc-400 max-w-[200px] truncate">{student.reason}</td>
    <td className="py-4 px-4 text-right">
      <button className="p-2 hover:bg-zinc-700 rounded-lg text-zinc-500 hover:text-white transition-colors opacity-0 group-hover:opacity-100">
        <MoreHorizontal className="w-4 h-4" />
      </button>
    </td>
  </motion.tr>
);

export default function ExecutiveDashboard() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 p-6 md:p-12 font-sans">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-white tracking-tight">Institution Placement Health</h1>
            <p className="text-zinc-400 mt-1">Real-time employability intelligence across all departments</p>
          </div>
          <div className="flex gap-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
              <input 
                type="text" 
                placeholder="Search students, departments..." 
                className="pl-9 pr-4 py-2 bg-zinc-900 border border-zinc-800 rounded-lg text-sm text-zinc-200 placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/50 w-64"
              />
            </div>
            <button className="px-4 py-2 bg-zinc-900 border border-zinc-800 rounded-lg text-sm font-medium text-zinc-300 hover:bg-zinc-800 transition-colors flex items-center gap-2">
              <Filter className="w-4 h-4" />
              Filters
            </button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard 
            title="Total Students" 
            value="2,450" 
            change="+12% vs last year" 
            changeType="positive" 
            icon={Users}
            subtitle="Across 5 departments"
          />
          <StatCard 
            title="Placement Ready" 
            value="1,680" 
            change="+8.5% vs last month" 
            changeType="positive" 
            icon={Award}
            subtitle="68.5% of total cohort"
          />
          <StatCard 
            title="At-Risk Students" 
            value="342" 
            change="-5% vs last month" 
            changeType="positive" 
            icon={AlertTriangle}
            subtitle="Requiring immediate intervention"
          />
          <StatCard 
            title="Avg. Readiness Score" 
            value="76.4" 
            change="-1.2% vs last month" 
            changeType="negative" 
            icon={TrendingUp}
            subtitle="Target: 80.0+"
          />
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Department Performance */}
          <div className="lg:col-span-2 bg-zinc-900/40 backdrop-blur-md border border-zinc-800/60 rounded-2xl p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-white">Department Readiness Distribution</h3>
              <select className="bg-zinc-950 border border-zinc-800 rounded-lg text-xs text-zinc-400 px-3 py-1.5 focus:outline-none">
                <option>All Departments</option>
                <option>Computer Science</option>
                <option>Electronics</option>
              </select>
            </div>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={departmentData} layout="vertical" margin={{ left: 20 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#27272a" horizontal={false} />
                  <XAxis type="number" domain={[0, 100]} tick={{ fill: '#71717a', fontSize: 12 }} />
                  <YAxis dataKey="name" type="category" tick={{ fill: '#a1a1aa', fontSize: 12 }} width={100} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#18181b', borderColor: '#27272a', borderRadius: '8px', color: '#fff' }}
                    cursor={{ fill: '#27272a', opacity: 0.5 }}
                  />
                  <Bar dataKey="ready" name="Placement Ready (%)" fill="#10b981" radius={[0, 4, 4, 0]} barSize={20} />
                  <Bar dataKey="atRisk" name="At Risk (%)" fill="#f43f5e" radius={[0, 4, 4, 0]} barSize={20} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Placement Trends */}
          <div className="bg-zinc-900/40 backdrop-blur-md border border-zinc-800/60 rounded-2xl p-6">
            <h3 className="text-lg font-semibold text-white mb-6">6-Month Placement Trend</h3>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={trendData}>
                  <defs>
                    <linearGradient id="colorPlacements" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#818cf8" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#818cf8" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
                  <XAxis dataKey="month" tick={{ fill: '#71717a', fontSize: 12 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: '#71717a', fontSize: 12 }} axisLine={false} tickLine={false} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#18181b', borderColor: '#27272a', borderRadius: '8px', color: '#fff' }}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="placements" 
                    stroke="#818cf8" 
                    strokeWidth={2}
                    fillOpacity={1} 
                    fill="url(#colorPlacements)" 
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* At-Risk Students Table */}
        <div className="bg-zinc-900/40 backdrop-blur-md border border-zinc-800/60 rounded-2xl overflow-hidden">
          <div className="p-6 border-b border-zinc-800/60 flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-white flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-rose-400" />
                Priority Intervention List
              </h3>
              <p className="text-sm text-zinc-400 mt-1">Students requiring immediate placement officer attention</p>
            </div>
            <button className="text-sm font-medium text-indigo-400 hover:text-indigo-300 transition-colors">
              View All At-Risk Students
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-zinc-950/50 border-b border-zinc-800/60">
                  <th className="py-3 px-4 text-xs font-semibold text-zinc-500 uppercase tracking-wider">Student</th>
                  <th className="py-3 px-4 text-xs font-semibold text-zinc-500 uppercase tracking-wider">CGPA</th>
                  <th className="py-3 px-4 text-xs font-semibold text-zinc-500 uppercase tracking-wider">Readiness</th>
                  <th className="py-3 px-4 text-xs font-semibold text-zinc-500 uppercase tracking-wider">Primary Risk Factor</th>
                  <th className="py-3 px-4 text-xs font-semibold text-zinc-500 uppercase tracking-wider text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {atRiskStudents.map((student) => (
                  <AtRiskRow key={student.id} student={student} />
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}