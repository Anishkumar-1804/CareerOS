import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import StudentProfileDashboard from "@/components/StudentProfileDashboard";

export default async function StudentDashboardPage() {
  const session = await auth();
  if (!session?.user) redirect("/login");

  // Fetch the student's latest data
  const student = await prisma.student.findFirst({
    where: { userId: session.user.id },
    include: {
      department: true,
      skills: true,
      projects: true,
      certifications: true,
      readinessReports: {
        orderBy: { createdAt: "desc" },
        take: 1,
      },
    },
  });

  if (!student) {
    return (
      <div className="flex h-[60vh] items-center justify-center">
        <p className="text-zinc-400">Profile not found. Please contact your placement officer.</p>
      </div>
    );
  }

  // Transform data for the component
  const mockStudentData = {
    name: `${student.firstName} ${student.lastName}`,
    role: `${student.degree} in ${student.department.name}`,
    department: student.college,
    cgpa: student.cgpa,
    graduationYear: student.graduationYear,
    readinessScore: student.readinessReports[0]?.score || student.readinessScore,
    readinessLevel: student.readinessReports[0]?.level || student.readinessLevel,
    hiringProbability: student.hiringProbability,
    skills: [
      { category: "Technical", value: student.readinessScore > 70 ? 85 : 60 },
      { category: "Projects", value: student.projects.length > 1 ? 80 : 50 },
      { category: "Resume", value: student.atsScore > 0 ? student.atsScore : 65 },
      { category: "Communication", value: 75 },
      { category: "Certifications", value: student.certifications.length > 0 ? 80 : 40 },
      { category: "Profile", value: student.profileCompleteness },
    ],
  };

  // We'll pass this as a prop or use a client component wrapper. 
  // For simplicity in this architecture, we render the component and it can fetch or we pass via context/props.
  // Let's create a client wrapper for this page to pass the data cleanly.
  
  return <StudentDashboardClient initialData={mockStudentData} />;
}

import StudentDashboardClient from "./StudentDashboardClient";