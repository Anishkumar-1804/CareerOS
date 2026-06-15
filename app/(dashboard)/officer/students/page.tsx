import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { StudentDirectoryClient } from "./StudentDirectoryClient";

export default async function StudentDirectoryPage({
  searchParams,
}: {
  searchParams: Promise<{ department?: string; readiness?: string; search?: string }>;
}) {
  const session = await auth();
  if (!session?.user) redirect("/login");

  const params = await searchParams;
  
  // Build Prisma query based on filters
  const where: any = {};
  
  if (params.department && params.department !== "all") {
    where.department = { code: params.department };
  }
  
  if (params.readiness && params.readiness !== "all") {
    where.readinessLevel = params.readiness;
  }
  
  if (params.search) {
    where.OR = [
      { firstName: { contains: params.search, mode: "insensitive" } },
      { lastName: { contains: params.search, mode: "insensitive" } },
      { email: { contains: params.search, mode: "insensitive" } },
    ];
  }

  const [students, departments] = await Promise.all([
    prisma.student.findMany({
      where,
      include: {
        department: true,
        user: { select: { email: true } },
      },
      orderBy: { readinessScore: "desc" },
      take: 50, // Pagination limit for demo
    }),
    prisma.department.findMany({
      select: { code: true, name: true },
    }),
  ]);

  // Transform data for client component
  const formattedStudents = students.map(s => ({
    id: s.id,
    name: `${s.firstName} ${s.lastName}`,
    email: s.user.email,
    department: s.department.name,
    deptCode: s.department.code,
    cgpa: s.cgpa,
    graduationYear: s.graduationYear,
    readinessScore: s.readinessScore,
    readinessLevel: s.readinessLevel,
    hiringProbability: s.hiringProbability,
    profileCompleteness: s.profileCompleteness,
  }));

  return (
    <StudentDirectoryClient 
      initialStudents={formattedStudents} 
      departments={departments}
      currentFilters={params}
    />
  );
}