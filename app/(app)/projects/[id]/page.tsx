import Link from "next/link";
import { createServerClient } from "@/lib/supabase/server";
import { ArrowLeft, Plus } from "lucide-react";

export const dynamic = 'force-dynamic'

export default async function ProjectDetailPage({ params }: { params: { id: string } }) {
  const supabase = await createServerClient();
  
  // Mock data for now - will be replaced with real queries
  const project = {
    id: params.id,
    name: "Johannesburg Tower Development",
    contractType: "JBCC",
    contractValue: 45000000,
    employer: "ABC Properties Ltd",
    siteLocation: "Johannesburg, Gauteng",
    status: "active",
    exposure: 1200000,
    coCount: 23,
    startDate: "2024-01-15",
    endDate: "2025-12-31",
  };

  const changeOrders = [
    {
      id: 1,
      coNumber: "CO-047",
      title: "Additional excavation for unforeseen rock",
      status: "under_review",
      costImpact: 234500,
      timeImpact: 14,
      dateSubmitted: "2024-05-15",
      riskLevel: "high",
    },
    {
      id: 2,
      coNumber: "CO-046",
      title: "Reinforcement design changes",
      status: "approved",
      costImpact: 156000,
      timeImpact: 7,
      dateSubmitted: "2024-05-10",
      riskLevel: "low",
    },
    {
      id: 3,
      coNumber: "CO-045",
      title: "Formwork specification update",
      status: "pending",
      costImpact: 89000,
      timeImpact: 5,
      dateSubmitted: "2024-05-08",
      riskLevel: "medium",
    },
  ];

  return (
    <div className="p-8">
      <div className="mb-8">
        <Link href="/projects" className="flex items-center gap-2 text-text-muted hover:text-primary-accent font-body mb-4">
          <ArrowLeft className="h-4 w-4" />
          Back to Projects
        </Link>
        <div className="flex justify-between items-start">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <h1 className="font-display text-4xl text-primary-accent">{project.name}</h1>
              <span className={`px-3 py-1 rounded text-sm font-body border ${
                project.contractType === "JBCC" ? "bg-blue-500/10 text-blue-500 border-blue-500" :
                project.contractType === "FIDIC" ? "bg-purple-500/10 text-purple-500 border-purple-500" :
                "bg-gray-500/10 text-gray-500 border-gray-500"
              }`}>
                {project.contractType}
              </span>
            </div>
            <p className="font-body text-text-muted">{project.employer} • {project.siteLocation}</p>
          </div>
          <Link
            href="/upload"
            className="flex items-center gap-2 px-4 py-2 bg-primary-accent text-primary-bg font-body font-semibold rounded hover:bg-yellow-400 transition-colors"
          >
            <Plus className="h-5 w-5" />
            Upload CO
          </Link>
        </div>
      </div>

      {/* Project Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-primary-surface p-6 rounded shadow-hard border border-text-muted">
          <p className="font-body text-sm text-text-muted mb-2">Contract Value</p>
          <p className="font-mono text-2xl text-primary-accent">{formatZAR(project.contractValue)}</p>
        </div>
        <div className="bg-primary-surface p-6 rounded shadow-hard border border-text-muted">
          <p className="font-body text-sm text-text-muted mb-2">Total Exposure</p>
          <p className="font-mono text-2xl text-primary-accent">{formatZAR(project.exposure)}</p>
        </div>
        <div className="bg-primary-surface p-6 rounded shadow-hard border border-text-muted">
          <p className="font-body text-sm text-muted mb-2">Change Orders</p>
          <p className="font-mono text-2xl text-text-primary">{project.coCount}</p>
        </div>
        <div className="bg-primary-surface p-6 rounded shadow-hard border border-text-muted">
          <p className="font-body text-sm text-text-muted mb-2">Status</p>
          <p className="font-body text-2xl text-success capitalize">{project.status.replace("_", " ")}</p>
        </div>
      </div>

      {/* Change Orders Table */}
      <div className="bg-primary-surface p-6 rounded shadow-hard border border-text-muted">
        <h2 className="font-display text-2xl text-primary-accent mb-6">Change Orders</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="font-body text-sm text-text-muted border-b border-text-muted">
                <th className="text-left pb-3">CO#</th>
                <th className="text-left pb-3">Title</th>
                <th className="text-left pb-3">Status</th>
                <th className="text-left pb-3">Cost Impact</th>
                <th className="text-left pb-3">Time Impact</th>
                <th className="text-left pb-3">Risk</th>
                <th className="text-left pb-3">Date Submitted</th>
              </tr>
            </thead>
            <tbody>
              {changeOrders.map((co) => (
                <tr key={co.id} className="font-body border-b border-text-muted/50 hover:bg-primary-bg/50">
                  <td className="py-4">
                    <Link href={`/change-orders/${co.id}`} className="font-mono text-primary-accent hover:underline">
                      {co.coNumber}
                    </Link>
                  </td>
                  <td className="py-4 text-text-primary">{co.title}</td>
                  <td className="py-4">
                    <span className={`px-2 py-1 rounded text-xs font-body ${
                      co.status === 'approved' ? 'bg-success/10 text-success' :
                      co.status === 'under_review' ? 'bg-warning/10 text-warning' :
                      co.status === 'pending' ? 'bg-primary-accent/10 text-primary-accent' :
                      'bg-gray-500/10 text-gray-500'
                    }`}>
                      {co.status.replace("_", " ").toUpperCase()}
                    </span>
                  </td>
                  <td className="py-4 font-mono text-primary-accent">{formatZAR(co.costImpact)}</td>
                  <td className="py-4 font-mono text-text-primary">{co.timeImpact} days</td>
                  <td className="py-4">
                    <span className={`px-2 py-1 rounded text-xs font-body ${
                      co.riskLevel === 'high' ? 'bg-danger/10 text-danger' :
                      co.riskLevel === 'medium' ? 'bg-warning/10 text-warning' :
                      'bg-success/10 text-success'
                    }`}>
                      {co.riskLevel.toUpperCase()}
                    </span>
                  </td>
                  <td className="py-4 font-mono text-text-muted">{co.dateSubmitted}</td>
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
