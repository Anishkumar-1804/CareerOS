import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { Sidebar } from "@/components/dashboard/sidebar";
import { TopNav } from "@/components/dashboard/top-nav";
import { getCurrentUserWithProfile } from "@/lib/auth";
import { AICareerCoach } from "@/components/shared/ai-career-coach";
import { Role } from "@prisma/client";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();
  
  if (!session?.user) {
    redirect("/login");
  }

  const user = await getCurrentUserWithProfile();
  if (!user) {
    redirect("/login");
  }

  const displayName = user.student?.firstName || user.officer?.firstName || user.admin?.firstName || "User";

  return (
    <div className="flex min-h-screen bg-zinc-950">
      <Sidebar role={user.role} />
      <main className="flex-1 pl-64">
        <TopNav userName={displayName} role={user.role} />
        <div className="p-6 md:p-8">
          {children}
        </div>
      </main>
      {user.role === Role.STUDENT && <AICareerCoach />}
    </div>
  );
}