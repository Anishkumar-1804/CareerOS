import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { FileUploader } from "@/components/shared/file-uploader";
import { uploadAndAnalyzeResume } from "@/actions/resume";
import { FileText, TrendingUp, AlertTriangle, CheckCircle2, Lightbulb } from "lucide-react";

export default async function ResumeIntelligencePage() {
  const session = await auth();
  if (!session?.user) redirect("/login");

  const student = await prisma.student.findFirst({
    where: { userId: session.user.id },
    include: {
      resumes: {
        orderBy: { createdAt: "desc" },
        take: 1,
      },
    },
  });

  if (!student) redirect("/student/dashboard");

  const latestResume = student.resumes[0];
  const analysis = latestResume?.parsedData as any;

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      <div>
        <h1 className="text-3xl font-bold text-white tracking-tight">Resume Intelligence</h1>
        <p className="text-zinc-400 mt-1">Optimize your resume for Applicant Tracking Systems (ATS) and recruiter reviews.</p>
      </div>

      {/* Upload Section */}
      <div className="glass-card p-6">
        <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
          <FileText className="w-5 h-5 text-brand-400" />
          Upload Resume
        </h2>
        <FileUploader 
          studentId={student.id} 
          onUpload={async (formData) => {
            "use server";
            return await uploadAndAnalyzeResume(student.id, formData);
          }} 
        />
      </div>

      {/* Existing Analysis Display */}
      {analysis && (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
          {/* Score Header */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="glass-card p-6 flex flex-col items-center justify-center text-center">
              <div className="relative mb-3">
                <svg className="w-24 h-24 transform -rotate-90">
                  <circle cx="48" cy="48" r="40" stroke="currentColor" strokeWidth="6" fill="transparent" className="text-zinc-800" />
                  <circle 
                    cx="48" cy="48" r="40" 
                    stroke={analysis.atsScore >= 80 ? "#10b981" : analysis.atsScore >= 60 ? "#f59e0b" : "#f43f5e"} 
                    strokeWidth="6" fill="transparent" 
                    strokeDasharray={251.2} 
                    strokeDashoffset={251.2 - (251.2 * analysis.atsScore) / 100} 
                    strokeLinecap="round"
                  />
                </svg>
                <span className="absolute inset-0 flex items-center justify-center text-2xl font-bold text-white">
                  {analysis.atsScore}
                </span>
              </div>
              <h3 className="text-sm font-medium text-zinc-300">Overall ATS Score</h3>
              <p className="text-xs text-zinc-500 mt-1">
                {analysis.atsScore >= 80 ? "Excellent" : analysis.atsScore >= 60 ? "Good, needs tweaks" : "Requires significant improvement"}
              </p>
            </div>

            <div className="glass-card p-6 md:col-span-2">
              <h3 className="text-sm font-semibold text-zinc-300 mb-4 flex items-center gap-2">
                <Lightbulb className="w-4 h-4 text-amber-400" /> AI Optimization Tips
              </h3>
              <ul className="space-y-3">
                {analysis.recommendations.map((rec: string, i: number) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-zinc-300">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    {rec}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Detailed Breakdown */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="glass-card p-6">
              <h3 className="text-sm font-semibold text-zinc-300 mb-4 flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-emerald-400" /> Resume Strengths
              </h3>
              <ul className="space-y-3">
                {analysis.strengths.map((s: string, i: number) => (
                  <li key={i} className="text-sm text-zinc-400 flex items-start gap-2">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" /> {s}
                  </li>
                ))}
              </ul>
            </div>

            <div className="glass-card p-6">
              <h3 className="text-sm font-semibold text-zinc-300 mb-4 flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-rose-400" /> Formatting & Content Issues
              </h3>
              <ul className="space-y-3">
                {analysis.formattingIssues.map((issue: string, i: number) => (
                  <li key={i} className="text-sm text-zinc-400 flex items-start gap-2">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-rose-500 shrink-0" /> {issue}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Extracted Skills Preview */}
          {analysis.extractedSkills && analysis.extractedSkills.length > 0 && (
            <div className="glass-card p-6">
              <h3 className="text-sm font-semibold text-zinc-300 mb-4">Extracted Skills (Auto-Parsed)</h3>
              <div className="flex flex-wrap gap-2">
                {analysis.extractedSkills.map((skill: any, i: number) => (
                  <span key={i} className="px-3 py-1.5 bg-zinc-800/80 border border-zinc-700 rounded-lg text-xs font-medium text-zinc-200 flex items-center gap-2">
                    {skill.name}
                    <span className="text-[10px] uppercase tracking-wider text-zinc-500 bg-zinc-900 px-1.5 py-0.5 rounded">{skill.category}</span>
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}