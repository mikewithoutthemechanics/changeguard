import Link from "next/link";
import { createServerClient } from "@/lib/supabase/server";
import { Plus } from "lucide-react";

export const dynamic = 'force-dynamic'

export default async function ChangeOrdersPage() {
  const supabase = createServerClient();
  
  // Mock data for now - will be replaced with real queries
  const changeOrders = [
    {
      id: 1,
      coNumber: "CO-047",
      title: "Additional excavation for unforeseen rock",
      project: "Johannesburg Tower Development",
      projectId: 1,
      status: "under_review",
      costImpact: 234500,
      timeImpact: 14,
      dateSubmitted: "2024-05-15",
      responseDueDate: "2024-05-22",
      riskLevel: "high",
      contractClause: "JBCC 26.1",
    },
    {
      id: 2,
      coNumber: "CO-046",
      title: "Reinforcement design changes",
      project: "Cape Town Logistics Hub",
      projectId: 2,
      status: "approved",
      costImpact: 156000,
      timeImpact: 7,
      dateSubmitted: "2024-05-10",
      responseDueDate: "2024-05-17",
      riskLevel: "low",
      contractClause: "FIDIC 13.1",
    },
    {
      id: 3,
      coNumber: "CO-045",
      title: "Formwork specification update",
      project: "Durban Port Expansion",
      projectId: 3,
      status: "pending",
      costImpact: 89000,
      timeImpact: 5,
      dateSubmitted: "2024-05-08",
      responseDueDate: "2024-05-15",
      riskLevel: "medium",
      contractClause: "NEC 60.1",
    },
    {
      id: 4,
      coNumber: "CO-044",
      title: "Waterproofing membrane upgrade",
      project: "Johannesburg Tower Development",
      projectId: 1,
      status: "rejected",
      costImpact: 45000,
      timeImpact: 3,
      dateSubmitted: "2024-05-05",
      responseDueDate: "2024-05-12",
      riskLevel: "low",
      contractClause: "JBCC 26.2",
    },
  ];

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="font-display text-4xl text-primary-accent">Change Orders</h1>
        <Link
          href="/upload"
          className="flex items-center gap-2 px-4 py-2 bg-primary-accent text-primary-bg font-body font-semibold rounded hover:bg-yellow-400 transition-colors"
        >
          <Plus className="h-5 w-5" />
          Upload CO
        </Link>
      </div>

      <div className="bg-primary-surface rounded shadow-hard border border-text-muted">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="font-body text-sm text-text-muted border-b border-text-muted">
                <th className="text-left pb-3 px-6">CO#</th>
                <th className="text-left pb-3 px-6">Title</th>
                <th className="text-left pb-3 px-6">Project</th>
                <th className="text-left pb-3 px-6">Status</th>
                <th className="text-left pb-3 px-6">Cost Impact</th>
                <th className="text-left pb-3 px-6">Time Impact</th>
                <th className="text-left pb-3 px-6">Risk</th>
                <th className="text-left pb-3 px-6">Response Due</th>
              </tr>
            </thead>
            <tbody>
              {changeOrders.map((co) => (
                <tr key={co.id} className="font-body border-b border-text-muted/50 hover:bg-primary-bg/50">
                  <td className="py-4 px-6">
                    <Link href={`/change-orders/${co.id}`} className="font-mono text-primary-accent hover:underline">
                      {co.coNumber}
                    </Link>
                  </td>
                  <td className="py-4 px-6 text-text-primary">{co.title}</td>
                  <td className="py-4 px-6">
                    <Link href={`/projects/${co.projectId}`} className="text-text-muted hover:text-primary-accent">
                      {co.project}
                    </Link>
                  </td>
                  <td className="py-4 px-6">
                    <span className={`px-2 py-1 rounded text-xs font-body ${
                      co.status === 'approved' ? 'bg-success/10 text-success' :
                      co.status === 'under_review' ? 'bg-warning/10 text-warning' :
                      co.status === 'pending' ? 'bg-primary-accent/10 text-primary-accent' :
                      co.status === 'rejected' ? 'bg-danger/10 text-danger' :
                      'bg-gray-500/10 text-gray-500'
                    }`}>
                      {co.status.replace("_", " ").toUpperCase()}
                    </span>
                  </td>
                  <td className="py-4 px-6 font-mono text-primary-accent">{formatZAR(co.costImpact)}</td>
                  <td className="py-4 px-6 font-mono text-text-primary">{co.timeImpact} days</td>
                  <td className="py-4 px-6">
                    <span className={`px-2 py-1 rounded text-xs font-body ${
                      co.riskLevel === 'high' ? 'bg-danger/10 text-danger' :
                      co.riskLevel === 'medium' ? 'bg-warning/10 text-warning' :
                      'bg-success/10 text-success'
                    }`}>
                      {co.riskLevel.toUpperCase()}
                    </span>
                  </td>
                  <td className="py-4 px-6 font-mono text-text-muted">{co.responseDueDate}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function formatZAR(amount: number): string {
  return new Intl.NumberFormat('en-ZA', {
    style: 'currency',
    currency: 'ZAR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}
