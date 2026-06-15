import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";

export default async function AdminUsersPage() {
  const session = await auth();
  if (!session?.user) redirect("/login");

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-white tracking-tight">User Management</h1>
        <p className="text-zinc-400 mt-1">Manage system users, roles, and permissions.</p>
      </div>
      <div className="glass-card p-12 text-center">
        <p className="text-zinc-400">User management interface coming in v1.1. Currently managed via Prisma Studio.</p>
      </div>
    </div>
  );
}