import Link from "next/link";
import { createServerClient } from "@/lib/supabase/server";
import { Plus } from "lucide-react";

export const dynamic = 'force-dynamic'

export default async function ProjectsPage() {
  const supabase = createServerClient();
  
  // Mock data for now - will be replaced with real queries
  const projects = [
    {
      id: 1,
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
    },
    {
      id: 2,
      name: "Cape Town Logistics Hub",
      contractType: "FIDIC",
      contractValue: 28000000,
      employer: "Global Trade Corp",
      siteLocation: "Cape Town, Western Cape",
      status: "active",
      exposure: 840000,
      coCount: 15,
      startDate: "2024-03-01",
      endDate: "2025-08-30",
    },
    {
      id: 3,
      name: "Durban Port Expansion",
      contractType: "NEC",
      contractValue: 62000000,
      employer: "Transnet",
      siteLocation: "Durban, KwaZulu-Natal",
      status: "active",
      exposure: 305000,
      coCount: 8,
      startDate: "2023-11-01",
      endDate: "2026-06-30",
    },
  ];

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="font-display text-4xl text-primary-accent">Projects</h1>
        <Link
          href="/projects/new"
          className="flex items-center gap-2 px-4 py-2 bg-primary-accent text-primary-bg font-body font-semibold rounded hover:bg-yellow-400 transition-colors"
        >
          <Plus className="h-5 w-5" />
          New Project
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </div>
  );
}

function ProjectCard({ project }: { project: any }) {
  const getContractBadgeColor = (type: string) => {
    switch (type) {
      case "JBCC": return "bg-blue-500/10 text-blue-500 border-blue-500";
      case "FIDIC": return "bg-purple-500/10 text-purple-500 border-purple-500";
      case "NEC": return "bg-green-500/10 text-green-500 border-green-500";
      case "GCC": return "bg-orange-500/10 text-orange-500 border-orange-500";
      default: return "bg-gray-500/10 text-gray-500 border-gray-500";
    }
  };

  const getStatusBadgeColor = (status: string) => {
    switch (status) {
      case "active": return "bg-success/10 text-success border-success";
      case "practical_completion": return "bg-warning/10 text-warning border-warning";
      case "defects": return "bg-danger/10 text-danger border-danger";
      case "closed": return "bg-text-muted/10 text-text-muted border-text-muted";
      default: return "bg-gray-500/10 text-gray-500 border-gray-500";
    }
  };

  return (
    <Link href={`/projects/${project.id}`}>
      <div className="bg-primary-surface p-6 rounded shadow-hard border border-text-muted hover:border-primary-accent transition-colors">
        <div className="flex justify-between items-start mb-4">
          <h3 className="font-display text-xl text-primary-accent flex-1">{project.name}</h3>
          <span className={`px-2 py-1 rounded text-xs font-body border ${getContractBadgeColor(project.contractType)}`}>
            {project.contractType}
          </span>
        </div>

        <div className="space-y-2 mb-4">
          <div className="flex justify-between">
            <span className="font-body text-sm text-text-muted">Employer</span>
            <span className="font-body text-sm text-text-primary">{project.employer}</span>
          </div>
          <div className="flex justify-between">
            <span className="font-body text-sm text-text-muted">Location</span>
            <span className="font-body text-sm text-text-primary">{project.siteLocation}</span>
          </div>
          <div className="flex justify-between">
            <span className="font-body text-sm text-text-muted">Contract Value</span>
            <span className="font-mono text-sm text-primary-accent">{formatZAR(project.contractValue)}</span>
          </div>
        </div>

        <div className="border-t border-text-muted pt-4">
          <div className="flex justify-between items-center mb-2">
            <span className="font-body text-sm text-text-muted">Total Exposure</span>
            <span className="font-mono text-lg text-primary-accent">{formatZAR(project.exposure)}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="font-body text-sm text-text-muted">Change Orders</span>
            <span className="font-mono text-sm text-text-primary">{project.coCount}</span>
          </div>
        </div>

        <div className="mt-4 pt-4 border-t border-text-muted">
          <span className={`px-2 py-1 rounded text-xs font-body border ${getStatusBadgeColor(project.status)}`}>
            {project.status.replace("_", " ").toUpperCase()}
          </span>
        </div>
      </div>
    </Link>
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
