import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { TrendingUp, Building2, DollarSign, Target } from "lucide-react";

export default async function CareerInsightsPage() {
  const session = await auth();
  if (!session?.user) redirect("/login");

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      <div>
        <h1 className="text-3xl font-bold text-white tracking-tight">Career Insights</h1>
        <p className="text-zinc-400 mt-1">Market demand, salary expectations, and role compatibility.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="glass-card p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-emerald-500/10 rounded-lg">
              <DollarSign className="w-5 h-5 text-emerald-400" />
            </div>
            <h3 className="text-lg font-semibold text-white">Expected Salary Range</h3>
          </div>
          <p className="text-3xl font-bold text-white mb-2">₹6.0L - ₹9.5L <span className="text-sm font-normal text-zinc-500">/ year</span></p>
          <p className="text-sm text-zinc-400">Based on your current skill stack (React, Node.js, TypeScript) and market trends for fresh graduates in Bangalore.</p>
        </div>

        <div className="glass-card p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-brand-500/10 rounded-lg">
              <Target className="w-5 h-5 text-brand-400" />
            </div>
            <h3 className="text-lg font-semibold text-white">Top Role Matches</h3>
          </div>
          <div className="space-y-3">
            {[
              { role: "Full Stack Developer", match: 92 },
              { role: "Frontend Engineer", match: 88 },
              { role: "Software Development Engineer", match: 85 },
            ].map((r, i) => (
              <div key={i} className="flex items-center justify-between">
                <span className="text-sm text-zinc-300">{r.role}</span>
                <div className="flex items-center gap-2">
                  <div className="w-24 h-1.5 bg-zinc-800 rounded-full overflow-hidden">
                    <div className="h-full bg-brand-500 rounded-full" style={{ width: `${r.match}%` }} />
                  </div>
                  <span className="text-xs font-semibold text-zinc-400 w-8 text-right">{r.match}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-card p-6 md:col-span-2">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-purple-500/10 rounded-lg">
              <Building2 className="w-5 h-5 text-purple-400" />
            </div>
            <h3 className="text-lg font-semibold text-white">Recommended Companies</h3>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {["Zoho", "Freshworks", "Razorpay", "Cred", "Infosys", "TCS", "Accenture", "Wipro"].map((company, i) => (
              <div key={i} className="p-4 bg-zinc-950/50 border border-zinc-800 rounded-xl text-center hover:border-zinc-700 transition-colors cursor-pointer group">
                <p className="text-sm font-medium text-zinc-300 group-hover:text-white">{company}</p>
                <p className="text-xs text-zinc-500 mt-1">High Hiring Volume</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}