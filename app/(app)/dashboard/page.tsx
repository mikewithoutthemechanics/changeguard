import { createServerClient } from "@/lib/supabase/server";

export const dynamic = 'force-dynamic'

export default async function DashboardPage() {
  const supabase = await createServerClient();
  
  // Fetch dashboard data
  const { data: { user } } = await supabase.auth.getUser();
  
  // Mock data for now - will be replaced with real queries
  const kpis = {
    totalExposure: 2345000,
    pendingResponse: 12,
    overdueCOs: 3,
    approvedThisMonth: 856000,
  };

  const projects = [
    { id: 1, name: "Project A", exposure: 1200000 },
    { id: 2, name: "Project B", exposure: 840000 },
    { id: 3, name: "Project C", exposure: 305000 },
  ];

  const riskFlags = [
    { id: 1, coNumber: "CO-047", project: "Project A", type: "pricing", severity: "warning", amount: 234500 },
    { id: 2, coNumber: "CO-046", project: "Project B", type: "duplicate", severity: "critical", amount: 156000 },
    { id: 3, coNumber: "CO-045", project: "Project A", type: "deadline", severity: "info", amount: 89000 },
  ];

  const deadlines = [
    { id: 1, coNumber: "CO-048", project: "Project A", dueDate: "2024-05-22", daysLeft: 3 },
    { id: 2, coNumber: "CO-047", project: "Project B", dueDate: "2024-05-25", daysLeft: 6 },
    { id: 3, coNumber: "CO-046", project: "Project C", dueDate: "2024-05-28", daysLeft: 9 },
  ];

  const activities = [
    { id: 1, message: "CO-047 uploaded — AI extracted R234,500 cost impact — 2 pricing flags raised", time: "2 hours ago" },
    { id: 2, message: "CO-046 approved — R156,000 added to Project B exposure", time: "5 hours ago" },
    { id: 3, message: "Duplicate detected: CO-045 matches CO-031 with 85% confidence", time: "1 day ago" },
  ];

  return (
    <div className="p-8">
      <h1 className="font-display text-4xl text-primary-accent mb-8">Dashboard</h1>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <KPICard
          label="Total Exposure"
          value={formatZAR(kpis.totalExposure)}
          subtitle="Approved + Pending"
        />
        <KPICard
          label="Pending Response"
          value={kpis.pendingResponse.toString()}
          subtitle="Change orders awaiting review"
        />
        <KPICard
          label="Overdue COs"
          value={kpis.overdueCOs.toString()}
          subtitle="Response deadline passed"
          variant="danger"
        />
        <KPICard
          label="Approved This Month"
          value={formatZAR(kpis.approvedThisMonth)}
          subtitle="Total approved amount"
          variant="success"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* Exposure by Project */}
        <div className="bg-primary-surface p-6 rounded shadow-hard border border-text-muted">
          <h2 className="font-display text-2xl text-primary-accent mb-6">Exposure by Project</h2>
          <div className="space-y-4">
            {projects.map((project) => (
              <div key={project.id}>
                <div className="flex justify-between mb-2">
                  <span className="font-body text-text-primary">{project.name}</span>
                  <span className="font-mono text-primary-accent">{formatZAR(project.exposure)}</span>
                </div>
                <div className="w-full bg-primary-bg rounded h-4">
                  <div
                    className="bg-primary-accent h-4 rounded"
                    style={{ width: `${(project.exposure / 1200000) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Risk Flags */}
        <div className="bg-primary-surface p-6 rounded shadow-hard border border-text-muted">
          <h2 className="font-display text-2xl text-primary-accent mb-6">Risk Flags</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="font-body text-sm text-text-muted border-b border-text-muted">
                  <th className="text-left pb-3">CO#</th>
                  <th className="text-left pb-3">Project</th>
                  <th className="text-left pb-3">Type</th>
                  <th className="text-left pb-3">Severity</th>
                  <th className="text-left pb-3">Amount</th>
                </tr>
              </thead>
              <tbody>
                {riskFlags.map((flag) => (
                  <tr key={flag.id} className="font-body border-b border-text-muted/50">
                    <td className="py-3 font-mono text-text-primary">{flag.coNumber}</td>
                    <td className="py-3 text-text-muted">{flag.project}</td>
                    <td className="py-3 capitalize text-text-muted">{flag.type}</td>
                    <td className="py-3">
                      <span className={`px-2 py-1 rounded text-xs font-body ${
                        flag.severity === 'critical' ? 'bg-danger/10 text-danger' :
                        flag.severity === 'warning' ? 'bg-warning/10 text-warning' :
                        'bg-primary-accent/10 text-primary-accent'
                      }`}>
                        {flag.severity}
                      </span>
                    </td>
                    <td className="py-3 font-mono text-primary-accent">{formatZAR(flag.amount)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Upcoming Deadlines */}
        <div className="bg-primary-surface p-6 rounded shadow-hard border border-text-muted">
          <h2 className="font-display text-2xl text-primary-accent mb-6">Upcoming Deadlines</h2>
          <div className="space-y-4">
            {deadlines.map((deadline) => (
              <div key={deadline.id} className="flex items-center justify-between p-4 bg-primary-bg rounded border border-text-muted">
                <div>
                  <p className="font-mono text-text-primary">{deadline.coNumber}</p>
                  <p className="font-body text-sm text-text-muted">{deadline.project}</p>
                </div>
                <div className="text-right">
                  <p className={`font-mono ${deadline.daysLeft < 7 ? 'text-danger' : 'text-primary-accent'}`}>
                    {deadline.daysLeft} days
                  </p>
                  <p className="font-body text-xs text-text-muted">{deadline.dueDate}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-primary-surface p-6 rounded shadow-hard border border-text-muted">
          <h2 className="font-display text-2xl text-primary-accent mb-6">Recent Activity</h2>
          <div className="space-y-4">
            {activities.map((activity) => (
              <div key={activity.id} className="p-4 bg-primary-bg rounded border border-text-muted">
                <p className="font-body text-text-primary mb-2">{activity.message}</p>
                <p className="font-body text-sm text-text-muted">{activity.time}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function KPICard({ label, value, subtitle, variant }: {
  label: string;
  value: string;
  subtitle: string;
  variant?: "danger" | "success";
}) {
  return (
    <div className={`bg-primary-surface p-6 rounded shadow-hard border ${variant === 'danger' ? 'border-danger' : variant === 'success' ? 'border-success' : 'border-text-muted'}`}>
      <p className="font-body text-sm text-text-muted mb-2">{label}</p>
      <p className={`font-mono text-3xl mb-2 ${variant === 'danger' ? 'text-danger' : variant === 'success' ? 'text-success' : 'text-primary-accent'}`}>
        {value}
      </p>
      <p className="font-body text-sm text-text-muted">{subtitle}</p>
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
