"use client";

import React, { useState, useTransition } from "react";
import { useRouter, usePathname, useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { Search, Filter, ChevronDown, MoreHorizontal, ArrowUpDown, ExternalLink } from "lucide-react";

interface Student {
  id: string;
  name: string;
  email: string;
  department: string;
  deptCode: string;
  cgpa: number;
  graduationYear: number;
  readinessScore: number;
  readinessLevel: string;
  hiringProbability: number;
  profileCompleteness: number;
}

interface Department {
  code: string;
  name: string;
}

interface StudentDirectoryClientProps {
  initialStudents: Student[];
  departments: Department[];
  currentFilters: { department?: string; readiness?: string; search?: string };
}

export function StudentDirectoryClient({ initialStudents, departments, currentFilters }: StudentDirectoryClientProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();
  
  const [sortConfig, setSortConfig] = useState<{ key: keyof Student; direction: "asc" | "desc" }>({ 
    key: "readinessScore", 
    direction: "desc" 
  });

  const createQueryString = (name: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value === "all" || !value) {
      params.delete(name);
    } else {
      params.set(name, value);
    }
    return params.toString();
  };

  const handleFilterChange = (name: string, value: string) => {
    startTransition(() => {
      router.push(`${pathname}?${createQueryString(name, value)}`);
    });
  };

  const handleSort = (key: keyof Student) => {
    let direction: "asc" | "desc" = "desc";
    if (sortConfig.key === key && sortConfig.direction === "desc") {
      direction = "asc";
    }
    setSortConfig({ key, direction });
  };

  const sortedStudents = [...initialStudents].sort((a, b) => {
    if (a[sortConfig.key] < b[sortConfig.key]) return sortConfig.direction === "asc" ? -1 : 1;
    if (a[sortConfig.key] > b[sortConfig.key]) return sortConfig.direction === "asc" ? 1 : -1;
    return 0;
  });

  const getReadinessColor = (level: string) => {
    switch (level) {
      case "EXCELLENT": return "bg-emerald-500/10 text-emerald-400 border-emerald-500/20";
      case "PLACEMENT_READY": return "bg-blue-500/10 text-blue-400 border-blue-500/20";
      case "IMPROVING": return "bg-amber-500/10 text-amber-400 border-amber-500/20";
      case "NEEDS_ATTENTION": return "bg-orange-500/10 text-orange-400 border-orange-500/20";
      case "HIGH_RISK": return "bg-rose-500/10 text-rose-400 border-rose-500/20";
      default: return "bg-zinc-800 text-zinc-400 border-zinc-700";
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white tracking-tight">Student Directory</h1>
        <p className="text-zinc-400 mt-1">Monitor, filter, and manage student employability profiles.</p>
      </div>

      {/* Filters Bar */}
      <div className="glass-card p-4 flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="relative w-full md:w-96">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
          <input
            type="text"
            placeholder="Search by name or email..."
            defaultValue={currentFilters.search}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                handleFilterChange("search", e.currentTarget.value);
              }
            }}
            className="w-full pl-10 pr-4 py-2 bg-zinc-950/50 border border-zinc-800 rounded-lg text-sm text-zinc-200 placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500/50"
          />
        </div>

        <div className="flex gap-3 w-full md:w-auto">
          <div className="relative">
            <select
              value={currentFilters.department || "all"}
              onChange={(e) => handleFilterChange("department", e.target.value)}
              className="appearance-none pl-3 pr-8 py-2 bg-zinc-950/50 border border-zinc-800 rounded-lg text-sm text-zinc-300 focus:outline-none focus:ring-2 focus:ring-brand-500/20 cursor-pointer"
            >
              <option value="all">All Departments</option>
              {departments.map(dept => (
                <option key={dept.code} value={dept.code}>{dept.name}</option>
              ))}
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500 pointer-events-none" />
          </div>

          <div className="relative">
            <select
              value={currentFilters.readiness || "all"}
              onChange={(e) => handleFilterChange("readiness", e.target.value)}
              className="appearance-none pl-3 pr-8 py-2 bg-zinc-950/50 border border-zinc-800 rounded-lg text-sm text-zinc-300 focus:outline-none focus:ring-2 focus:ring-brand-500/20 cursor-pointer"
            >
              <option value="all">All Readiness Levels</option>
              <option value="EXCELLENT">Excellent</option>
              <option value="PLACEMENT_READY">Placement Ready</option>
              <option value="IMPROVING">Improving</option>
              <option value="NEEDS_ATTENTION">Needs Attention</option>
              <option value="HIGH_RISK">High Risk</option>
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500 pointer-events-none" />
          </div>
        </div>
      </div>

      {/* Data Table */}
      <div className="glass-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-zinc-800 bg-zinc-950/30">
                <th className="py-4 px-6 text-xs font-semibold text-zinc-500 uppercase tracking-wider">
                  <button onClick={() => handleSort("name")} className="flex items-center gap-1 hover:text-zinc-300">
                    Student <ArrowUpDown className="w-3 h-3" />
                  </button>
                </th>
                <th className="py-4 px-6 text-xs font-semibold text-zinc-500 uppercase tracking-wider">Department</th>
                <th className="py-4 px-6 text-xs font-semibold text-zinc-500 uppercase tracking-wider text-right">
                  <button onClick={() => handleSort("cgpa")} className="flex items-center gap-1 hover:text-zinc-300 ml-auto">
                    CGPA <ArrowUpDown className="w-3 h-3" />
                  </button>
                </th>
                <th className="py-4 px-6 text-xs font-semibold text-zinc-500 uppercase tracking-wider text-right">
                  <button onClick={() => handleSort("readinessScore")} className="flex items-center gap-1 hover:text-zinc-300 ml-auto">
                    Readiness <ArrowUpDown className="w-3 h-3" />
                  </button>
                </th>
                <th className="py-4 px-6 text-xs font-semibold text-zinc-500 uppercase tracking-wider text-right">
                  <button onClick={() => handleSort("hiringProbability")} className="flex items-center gap-1 hover:text-zinc-300 ml-auto">
                    Hire Prob. <ArrowUpDown className="w-3 h-3" />
                  </button>
                </th>
                <th className="py-4 px-6 text-xs font-semibold text-zinc-500 uppercase tracking-wider text-center">Status</th>
                <th className="py-4 px-6 text-xs font-semibold text-zinc-500 uppercase tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/50">
              {sortedStudents.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-zinc-500">
                    No students found matching your filters.
                  </td>
                </tr>
              ) : (
                sortedStudents.map((student) => (
                  <motion.tr 
                    key={student.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="hover:bg-zinc-800/30 transition-colors group"
                  >
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-zinc-800 flex items-center justify-center text-xs font-semibold text-zinc-300 border border-zinc-700">
                          {student.name.split(" ").map(n => n[0]).join("")}
                        </div>
                        <div>
                          <p className="text-sm font-medium text-zinc-200">{student.name}</p>
                          <p className="text-xs text-zinc-500">{student.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <span className="text-sm text-zinc-400">{student.department}</span>
                    </td>
                    <td className="py-4 px-6 text-right">
                      <span className={`text-sm font-medium ${student.cgpa >= 8.0 ? "text-emerald-400" : student.cgpa >= 7.0 ? "text-zinc-300" : "text-rose-400"}`}>
                        {student.cgpa.toFixed(1)}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <div className="w-16 h-1.5 bg-zinc-800 rounded-full overflow-hidden">
                          <div 
                            className={`h-full rounded-full ${
                              student.readinessScore >= 80 ? "bg-emerald-500" : 
                              student.readinessScore >= 60 ? "bg-amber-500" : "bg-rose-500"
                            }`} 
                            style={{ width: `${student.readinessScore}%` }}
                          />
                        </div>
                        <span className="text-sm font-medium text-zinc-300 w-8">{student.readinessScore}</span>
                      </div>
                    </td>
                    <td className="py-4 px-6 text-right">
                      <span className="text-sm text-zinc-300">{(student.hiringProbability * 100).toFixed(0)}%</span>
                    </td>
                    <td className="py-4 px-6 text-center">
                      <span className={`inline-flex px-2.5 py-1 rounded-full text-xs font-semibold border ${getReadinessColor(student.readinessLevel)}`}>
                        {student.readinessLevel.replace("_", " ")}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-right">
                      <button className="p-2 hover:bg-zinc-700 rounded-lg text-zinc-500 hover:text-white transition-colors opacity-0 group-hover:opacity-100">
                        <ExternalLink className="w-4 h-4" />
                      </button>
                    </td>
                  </motion.tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        
        {/* Pagination Footer */}
        <div className="border-t border-zinc-800 px-6 py-4 flex items-center justify-between">
          <p className="text-sm text-zinc-500">
            Showing <span className="font-medium text-zinc-300">{sortedStudents.length}</span> students
          </p>
          <div className="flex gap-2">
            <button disabled className="px-3 py-1.5 text-sm font-medium text-zinc-500 bg-zinc-900/50 border border-zinc-800 rounded-lg cursor-not-allowed">
              Previous
            </button>
            <button className="px-3 py-1.5 text-sm font-medium text-zinc-300 bg-zinc-800 border border-zinc-700 rounded-lg hover:bg-zinc-700 transition-colors">
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}