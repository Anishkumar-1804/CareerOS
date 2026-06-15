import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";

export default async function OfficerAnalyticsPage() {
  const session = await auth();
  if (!session?.user) redirect("/login");

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-white tracking-tight">Advanced Analytics</h1>
        <p className="text-zinc-400 mt-1">Deep-dive placement trends, cohort analysis, and predictive modeling.</p>
      </div>
      <div className="glass-card p-12 text-center">
        <p className="text-zinc-400">Advanced analytics dashboard with historical trend exports coming in v1.1.</p>
      </div>
    </div>
  );
}