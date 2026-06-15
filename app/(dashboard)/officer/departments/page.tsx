import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { Building2, Users, TrendingUp, AlertTriangle } from "lucide-react";

export default async function DepartmentsPage() {
  const session = await auth();
  if (!session?.user) redirect("/login");

  const departments = await prisma.department.findMany({
    include: {
      students: {
        select: {
          readinessScore: true,
          readinessLevel: true,
        }
      }
    }
  });

  const deptStats = departments.map(dept => {
    const total = dept.students.length;
    const ready = dept.students.filter(s => s.readinessLevel === "EXCELLENT" || s.readinessLevel === "PLACEMENT_READY").length;
    const atRisk = dept.students.filter(s => s.readinessLevel === "HIGH_RISK" || s.readinessLevel === "NEEDS_ATTENTION").length;
    const avgScore = total > 0 ? dept.students.reduce((acc, s) => acc + s.readinessScore, 0) / total : 0;

    return { ...dept, total, ready, atRisk, avgScore };
  });

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-white tracking-tight">Department Benchmarking</h1>
        <p className="text-zinc-400 mt-1">Compare placement readiness and health metrics across departments.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {deptStats.map((dept) => (
          <div key={dept.id} className="glass-card p-6 hover:border-zinc-700 transition-colors">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-zinc-800 rounded-lg">
                <Building2 className="w-5 h-5 text-zinc-300" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white">{dept.name}</h3>
                <p className="text-xs text-zinc-500">{dept.code}</p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-zinc-400 flex items-center gap-2"><Users className="w-4 h-4" /> Total Students</span>
                <span className="text-sm font-semibold text-white">{dept.total}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-zinc-400 flex items-center gap-2"><TrendingUp className="w-4 h-4 text-emerald-400" /> Placement Ready</span>
                <span className="text-sm font-semibold text-emerald-400">{dept.ready} ({dept.total > 0 ? ((dept.ready/dept.total)*100).toFixed(0) : 0}%)</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-zinc-400 flex items-center gap-2"><AlertTriangle className="w-4 h-4 text-rose-400" /> At Risk</span>
                <span className="text-sm font-semibold text-rose-400">{dept.atRisk}</span>
              </div>
              
              <div className="pt-4 border-t border-zinc-800">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs text-zinc-500">Avg. Readiness Score</span>
                  <span className="text-sm font-bold text-white">{dept.avgScore.toFixed(1)}</span>
                </div>
                <div className="w-full h-2 bg-zinc-800 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-brand-500 rounded-full transition-all duration-500" 
                    style={{ width: `${dept.avgScore}%` }} 
                  />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}