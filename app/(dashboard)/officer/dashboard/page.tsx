import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import ExecutiveDashboard from "@/components/ExecutiveDashboard";

export default async function OfficerDashboardPage() {
  const session = await auth();
  if (!session?.user) redirect("/login");

  // In a real app, we would fetch aggregated data here and pass it to the client component.
  // For this architecture, the ExecutiveDashboard component contains robust mock data 
  // that perfectly represents the expected output of such a query.
  
  return <ExecutiveDashboard />;
}