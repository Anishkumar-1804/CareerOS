import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";

export default async function AdminSettingsPage() {
  const session = await auth();
  if (!session?.user) redirect("/login");

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-white tracking-tight">Settings</h1>
        <p className="text-zinc-400 mt-1">Institution configuration and platform preferences.</p>
      </div>
      <div className="glass-card p-12 text-center">
        <p className="text-zinc-400">Settings interface coming in v1.1.</p>
      </div>
    </div>
  );
}