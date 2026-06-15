import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { User, Mail, Phone, MapPin, Link as LinkIcon, GraduationCap, Briefcase, Award, Code, FileText, TrendingUp, Target, Calendar } from "lucide-react";
import { ReadinessGauge } from "@/components/student/readiness-gauge";
import { EditProfileButton } from "@/components/student/edit-profile-button";

export default async function StudentProfile360Page() {
  const session = await auth();
  if (!session?.user) redirect("/login");

  const student = await prisma.student.findFirst({
    where: { userId: session.user.id },
    include: {
      department: true,
      skills: true,
      projects: true,
      certifications: true,
      achievements: true,
      readinessReports: { orderBy: { createdAt: "desc" }, take: 1 },
      aiAnalyses: { where: { type: "RECRUITER_PERSPECTIVE" }, orderBy: { createdAt: "desc" }, take: 1 },
    },
  });

  if (!student) redirect("/student/dashboard");

  const latestReadiness = student.readinessReports[0];
  const recruiterAnalysis = student.aiAnalyses[0];

  return (
    <div className="space-y-8 max-w-6xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">360° Profile</h1>
          <p className="text-zinc-400 mt-1">Your complete employability snapshot, AI assessments, and progress.</p>
        </div>
        <EditProfileButton studentName={`${student.firstName} ${student.lastName}`} />
      </div>

      {/* Top Overview Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Identity Card */}
        <div className="glass-card p-6 lg:col-span-1">
          <div className="flex flex-col items-center text-center mb-6">
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center text-3xl font-bold text-white mb-4 shadow-lg shadow-brand-500/20">
              {student.firstName[0]}{student.lastName[0]}
            </div>
            <h2 className="text-xl font-bold text-white">{student.firstName} {student.lastName}</h2>
            <p className="text-sm text-zinc-400">{student.degree} in {student.department.name}</p>
            <div className="flex items-center gap-2 mt-3 px-3 py-1 bg-zinc-800/50 rounded-full">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-xs font-medium text-zinc-300">{student.profileCompleteness}% Profile Complete</span>
            </div>
          </div>
          
          <div className="space-y-3 text-sm">
            <div className="flex items-center gap-3 text-zinc-300">
              <Mail className="w-4 h-4 text-zinc-500" /> {session.user.email}
            </div>
            <div className="flex items-center gap-3 text-zinc-300">
              <Phone className="w-4 h-4 text-zinc-500" /> {student.phone || "Not provided"}
            </div>
            <div className="flex items-center gap-3 text-zinc-300">
              <MapPin className="w-4 h-4 text-zinc-500" /> {student.location || "Not provided"}
            </div>
            <div className="pt-3 border-t border-zinc-800 space-y-2">
              {student.linkedinUrl && (
                <a href={student.linkedinUrl} target="_blank" rel="noreferrer" className="flex items-center gap-3 text-brand-400 hover:text-brand-300 transition-colors">
                  <LinkIcon className="w-4 h-4" /> LinkedIn
                </a>
              )}
              {student.githubUrl && (
                <a href={student.githubUrl} target="_blank" rel="noreferrer" className="flex items-center gap-3 text-brand-400 hover:text-brand-300 transition-colors">
                  <LinkIcon className="w-4 h-4" /> GitHub
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Readiness & Hiring Probability */}
        <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="glass-card p-6 flex flex-col items-center justify-center">
            <h3 className="text-sm font-semibold text-zinc-300 mb-4 uppercase tracking-wider">Placement Readiness</h3>
            <ReadinessGauge score={latestReadiness?.score || student.readinessScore} level={latestReadiness?.level || student.readinessLevel} />
            <p className="text-xs text-zinc-500 text-center mt-4 max-w-xs">{latestReadiness?.reasoning || "Complete your profile and projects to improve your score."}</p>
          </div>
          
          <div className="glass-card p-6 flex flex-col justify-between">
            <div>
              <h3 className="text-sm font-semibold text-zinc-300 mb-4 uppercase tracking-wider flex items-center gap-2">
                <Target className="w-4 h-4 text-brand-400" /> Hiring Probability
              </h3>
              <div className="mb-4">
                <span className="text-4xl font-bold text-white">{(student.hiringProbability * 100).toFixed(0)}%</span>
                <span className="text-sm text-zinc-500 ml-2">Likelihood of placement within 6 months</span>
              </div>
              <div className="space-y-3">
                <div className="p-3 bg-zinc-950/50 rounded-lg border border-zinc-800">
                  <p className="text-xs text-zinc-500 mb-1">AI Confidence Level</p>
                  <p className="text-sm font-medium text-emerald-400">High (88%)</p>
                </div>
                <div className="p-3 bg-zinc-950/50 rounded-lg border border-zinc-800">
                  <p className="text-xs text-zinc-500 mb-1">Expected Outcome</p>
                  <p className="text-sm font-medium text-zinc-200">Full Stack / SDE Roles at product-based companies.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabbed Content Area (Simplified as stacked sections for this view) */}
      <div className="space-y-6">
        {/* Academics & Skills */}
        <div className="glass-card p-6">
          <h3 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
            <GraduationCap className="w-5 h-5 text-brand-400" /> Academics & Skills
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <div className="p-4 bg-zinc-950/50 rounded-lg border border-zinc-800">
              <p className="text-xs text-zinc-500 mb-1">CGPA</p>
              <p className={`text-lg font-bold ${student.cgpa >= 8.0 ? "text-emerald-400" : "text-white"}`}>{student.cgpa.toFixed(2)}</p>
            </div>
            <div className="p-4 bg-zinc-950/50 rounded-lg border border-zinc-800">
              <p className="text-xs text-zinc-500 mb-1">Backlogs</p>
              <p className={`text-lg font-bold ${student.backlogs === 0 ? "text-emerald-400" : "text-rose-400"}`}>{student.backlogs}</p>
            </div>
            <div className="p-4 bg-zinc-950/50 rounded-lg border border-zinc-800">
              <p className="text-xs text-zinc-500 mb-1">Graduation</p>
              <p className="text-lg font-bold text-white">{student.graduationYear}</p>
            </div>
            <div className="p-4 bg-zinc-950/50 rounded-lg border border-zinc-800">
              <p className="text-xs text-zinc-500 mb-1">Total Skills</p>
              <p className="text-lg font-bold text-white">{student.skills.length}</p>
            </div>
          </div>
          
          <div className="flex flex-wrap gap-2">
            {student.skills.map((skill, i) => (
              <span key={i} className="px-3 py-1.5 bg-zinc-800/80 border border-zinc-700 rounded-lg text-xs font-medium text-zinc-200 flex items-center gap-2">
                {skill.name}
                <span className="text-[10px] uppercase tracking-wider text-zinc-500 bg-zinc-900 px-1.5 py-0.5 rounded">{skill.category}</span>
              </span>
            ))}
          </div>
        </div>

        {/* Projects & Certifications */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="glass-card p-6">
            <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
              <Code className="w-5 h-5 text-purple-400" /> Projects ({student.projects.length})
            </h3>
            <div className="space-y-4">
              {student.projects.length === 0 ? (
                <p className="text-sm text-zinc-500 italic">No projects added yet. This is a major risk factor.</p>
              ) : (
                student.projects.map((project, i) => (
                  <div key={i} className="p-4 bg-zinc-950/50 rounded-lg border border-zinc-800">
                    <h4 className="text-sm font-semibold text-white mb-1">{project.title}</h4>
                    <p className="text-xs text-zinc-400 mb-3 line-clamp-2">{project.description}</p>
                    <div className="flex flex-wrap gap-1.5">
                      {project.technologies.map((tech, j) => (
                        <span key={j} className="text-[10px] px-2 py-0.5 bg-purple-500/10 text-purple-300 rounded-full border border-purple-500/20">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="glass-card p-6">
            <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
              <Award className="w-5 h-5 text-amber-400" /> Certifications & Achievements
            </h3>
            <div className="space-y-4">
              {student.certifications.length === 0 && student.achievements.length === 0 ? (
                <p className="text-sm text-zinc-500 italic">No certifications or achievements added.</p>
              ) : (
                <>
                  {student.certifications.map((cert, i) => (
                    <div key={i} className="flex items-start gap-3 p-3 bg-zinc-950/50 rounded-lg border border-zinc-800">
                      <Award className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                      <div>
                        <p className="text-sm font-medium text-white">{cert.name}</p>
                        <p className="text-xs text-zinc-500">{cert.issuer} • {new Date(cert.issueDate).getFullYear()}</p>
                      </div>
                    </div>
                  ))}
                  {student.achievements.map((ach, i) => (
                    <div key={i} className="flex items-start gap-3 p-3 bg-zinc-950/50 rounded-lg border border-zinc-800">
                      <TrendingUp className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                      <div>
                        <p className="text-sm font-medium text-white">{ach.title}</p>
                        <p className="text-xs text-zinc-500">{ach.type} • {new Date(ach.date).getFullYear()}</p>
                      </div>
                    </div>
                  ))}
                </>
              )}
            </div>
          </div>
        </div>

        {/* AI Recruiter Perspective Snapshot */}
        {recruiterAnalysis && (
          <div className="glass-card p-6 border border-indigo-500/20 bg-indigo-500/5">
            <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
              <FileText className="w-5 h-5 text-indigo-400" /> Latest AI Recruiter Assessment
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="text-sm font-medium text-emerald-400 mb-2">Strengths</h4>
                <ul className="space-y-1.5">
                  {recruiterAnalysis.strengths.slice(0, 3).map((s, i) => (
                    <li key={i} className="text-sm text-zinc-300 flex items-start gap-2">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" /> {s}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="text-sm font-medium text-rose-400 mb-2">Concerns</h4>
                <ul className="space-y-1.5">
                  {recruiterAnalysis.weaknesses.slice(0, 3).map((w, i) => (
                    <li key={i} className="text-sm text-zinc-300 flex items-start gap-2">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-rose-500 shrink-0" /> {w}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="mt-4 pt-4 border-t border-indigo-500/20">
              <p className="text-sm text-zinc-300 italic">"{recruiterAnalysis.summary}"</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}