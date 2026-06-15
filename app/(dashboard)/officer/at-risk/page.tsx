import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { AlertTriangle, Mail, UserCheck, TrendingUp } from "lucide-react";

export default async function AtRiskPage() {
  const session = await auth();
  if (!session?.user) redirect("/login");

  // Fetch students with HIGH_RISK or NEEDS_ATTENTION status
  const atRiskStudents = await prisma.student.findMany({
    where: {
      readinessLevel: {
        in: ["HIGH_RISK", "NEEDS_ATTENTION"],
      },
    },
    include: {
      department: true,
      user: { select: { email: true } },
      skills: true,
      projects: true,
    },
    orderBy: { readinessScore: "asc" },
  });

  return (
    <div className="space-y-8 max-w-6xl mx-auto">
      <div>
        <h1 className="text-3xl font-bold text-white tracking-tight flex items-center gap-3">
          <AlertTriangle className="w-8 h-8 text-rose-400" />
          Priority Intervention List
        </h1>
        <p className="text-zinc-400 mt-1">Students requiring immediate placement officer attention and support.</p>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="glass-card p-5 border-l-4 border-l-rose-500">
          <p className="text-sm text-zinc-400 mb-1">Total At-Risk Students</p>
          <p className="text-3xl font-bold text-white">{atRiskStudents.length}</p>
        </div>
        <div className="glass-card p-5 border-l-4 border-l-amber-500">
          <p className="text-sm text-zinc-400 mb-1">Avg. Readiness Score</p>
          <p className="text-3xl font-bold text-white">
            {atRiskStudents.length > 0 
              ? (atRiskStudents.reduce((acc, s) => acc + s.readinessScore, 0) / atRiskStudents.length).toFixed(1) 
              : "0.0"}
          </p>
        </div>
        <div className="glass-card p-5 border-l-4 border-l-brand-500">
          <p className="text-sm text-zinc-400 mb-1">Common Risk Factor</p>
          <p className="text-xl font-bold text-white">Missing Projects</p>
        </div>
      </div>

      {/* Intervention Cards */}
      <div className="space-y-4">
        {atRiskStudents.length === 0 ? (
          <div className="glass-card p-12 text-center">
            <UserCheck className="w-12 h-12 text-emerald-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-white mb-2">All Clear!</h3>
            <p className="text-zinc-400">No students are currently flagged as high risk or needing attention.</p>
          </div>
        ) : (
          atRiskStudents.map((student) => {
            const riskFactors = student.riskFactors || [];
            const hasProjects = student.projects.length > 0;
            const hasSkills = student.skills.length >= 3;
            
            return (
              <div key={student.id} className="glass-card p-6 flex flex-col md:flex-row gap-6 items-start md:items-center justify-between group hover:border-rose-500/30 transition-colors">
                <div className="flex items-start gap-4 flex-1">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 ${
                    student.readinessLevel === "HIGH_RISK" ? "bg-rose-500/10 text-rose-400" : "bg-amber-500/10 text-amber-400"
                  }`}>
                    <AlertTriangle className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white">{student.firstName} {student.lastName}</h3>
                    <p className="text-sm text-zinc-400">{student.department.name} • CGPA: {student.cgpa.toFixed(1)} • {student.user.email}</p>
                    
                    <div className="flex flex-wrap gap-2 mt-3">
                      {!hasProjects && (
                        <span className="px-2 py-1 bg-zinc-800 border border-zinc-700 rounded text-xs text-zinc-300 flex items-center gap-1">
                          <AlertTriangle className="w-3 h-3 text-amber-400" /> No Projects
                        </span>
                      )}
                      {!hasSkills && (
                        <span className="px-2 py-1 bg-zinc-800 border border-zinc-700 rounded text-xs text-zinc-300 flex items-center gap-1">
                          <AlertTriangle className="w-3 h-3 text-amber-400" /> Weak Skills
                        </span>
                      )}
                      {student.cgpa < 7.0 && (
                        <span className="px-2 py-1 bg-zinc-800 border border-zinc-700 rounded text-xs text-zinc-300 flex items-center gap-1">
                          <AlertTriangle className="w-3 h-3 text-rose-400" /> Low CGPA ({student.cgpa})
                        </span>
                      )}
                      {riskFactors.map((rf, i) => (
                        <span key={i} className="px-2 py-1 bg-rose-500/10 border border-rose-500/20 rounded text-xs text-rose-300">
                          {rf.replace(/_/g, " ")}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex flex-col items-end gap-3 w-full md:w-auto">
                  <div className="text-right">
                    <span className="text-2xl font-bold text-white">{student.readinessScore}</span>
                    <span className="text-sm text-zinc-500 ml-1">/ 100 Readiness</span>
                  </div>
                  <div className="flex gap-2">
                    <button className="px-3 py-2 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-sm font-medium rounded-lg transition-colors flex items-center gap-2">
                      <Mail className="w-4 h-4" />
                      Email
                    </button>
                    <button className="px-3 py-2 bg-brand-600 hover:bg-brand-500 text-white text-sm font-medium rounded-lg transition-colors flex items-center gap-2 shadow-lg shadow-brand-500/20">
                      <TrendingUp className="w-4 h-4" />
                      Assign Roadmap
                    </button>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}