import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { Users, Building2, ShieldCheck, TrendingUp } from "lucide-react";

export default async function AdminDashboardPage() {
  const session = await auth();
  if (!session?.user) redirect("/login");

  const [totalStudents, totalOfficers, totalDepts] = await Promise.all([
    prisma.student.count(),
    prisma.user.count({ where: { role: "PLACEMENT_OFFICER" } }),
    prisma.department.count(),
  ]);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-white tracking-tight">Admin Overview</h1>
        <p className="text-zinc-400 mt-1">System-wide metrics and institutional health.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="glass-card p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-zinc-800 rounded-xl"><Users className="w-6 h-6 text-zinc-300" /></div>
          </div>
          <h3 className="text-3xl font-bold text-white mb-1">{totalStudents}</h3>
          <p className="text-sm text-zinc-400">Total Students</p>
        </div>
        <div className="glass-card p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-zinc-800 rounded-xl"><ShieldCheck className="w-6 h-6 text-zinc-300" /></div>
          </div>
          <h3 className="text-3xl font-bold text-white mb-1">{totalOfficers}</h3>
          <p className="text-sm text-zinc-400">Placement Officers</p>
        </div>
        <div className="glass-card p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-zinc-800 rounded-xl"><Building2 className="w-6 h-6 text-zinc-300" /></div>
          </div>
          <h3 className="text-3xl font-bold text-white mb-1">{totalDepts}</h3>
          <p className="text-sm text-zinc-400">Departments</p>
        </div>
        <div className="glass-card p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-zinc-800 rounded-xl"><TrendingUp className="w-6 h-6 text-zinc-300" /></div>
          </div>
          <h3 className="text-3xl font-bold text-white mb-1">94.2%</h3>
          <p className="text-sm text-zinc-400">System Uptime</p>
        </div>
      </div>

      <div className="glass-card p-8 text-center">
        <h3 className="text-xl font-semibold text-white mb-2">Institution Placement Health Score</h3>
        <p className="text-6xl font-bold text-gradient-brand mb-4">87.5</p>
        <p className="text-zinc-400 max-w-md mx-auto">
          Your institution is performing in the top 15% of peer institutions. Continue focusing on skill gap interventions to improve further.
        </p>
      </div>
    </div>
  );
}