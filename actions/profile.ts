"use server";

import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function updateStudentProfile(data: {
  firstName: string;
  lastName: string;
  githubUrl?: string;
  linkedinUrl?: string;
}) {
  const session = await auth();
  if (!session?.user?.id) throw new Error("Unauthorized");

  const user = await prisma.user.findUnique({ 
    where: { id: session.user.id },
    include: { student: true }
  });

  if (!user?.student) throw new Error("Student profile not found");

  await prisma.student.update({
    where: { id: user.student.id },
    data: {
      firstName: data.firstName,
      lastName: data.lastName,
      githubUrl: data.githubUrl,
      linkedinUrl: data.linkedinUrl,
    },
  });

  revalidatePath("/student/profile");
  revalidatePath("/student/dashboard");

  return { success: true };
}
