import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import RoadmapClient from "./RoadmapClient";

export default async function RoadmapPage() {
  const session = await auth();
  if (!session?.user) redirect("/login");

  const student = await prisma.student.findFirst({
    where: { userId: session.user.id },
  });

  if (!student) {
    return (
      <div className="flex h-[60vh] items-center justify-center">
        <p className="text-zinc-400">Profile not found. Please contact your placement officer.</p>
      </div>
    );
  }

  return <RoadmapClient studentId={student.id} />;
}