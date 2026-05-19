import Link from "next/link";
import { createServerClient } from "@/lib/supabase/server";
import { ArrowLeft, AlertTriangle, Clock, FileText, TrendingUp, Shield } from "lucide-react";

export const dynamic = 'force-dynamic'

export default async function ChangeOrderDetailPage({ params }: { params: { id: string } }) {
  const supabase = createServerClient();
  
  // Mock data for now - will be replaced with real queries
  const changeOrder = {
    id: params.id,
    coNumber: "CO-047",
    title: "Additional excavation for unforeseen rock",
    project: "Johannesburg Tower Development",
    projectId: 1,
    claimant: "BuildCo Construction",
    employerRef: "SI-2024-047",
    dateOfInstruction: "2024-05-10",
    dateSubmitted: "2024-05-15",
    responseDueDate: "2024-05-22",
    status: "under_review",
    costImpact: 234500,
    timeImpact: 14,
    contractClause: "JBCC 26.1",
    riskLevel: "high",
    aiSummary: "This variation relates to additional excavation for unforeseen rock encountered at foundation level. The contractor claims additional costs for rock breaking and disposal.",
    pricingFlags: [
      {
        item: "Formwork to columns",
        claimedRate: 4200,
        benchmarkRate: 2800,
        variancePct: 50,
        severity: "critical",
      },
      {
        item: "Reinforcing steel",
        claimedRate: 28,
        benchmarkRate: 22,
        variancePct: 27,
        severity: "warning",
      },
    ],
    duplicateWarning: {
      isDuplicate: true,
      confidence: 0.85,
      duplicateOf: "CO-031",
      reason: "85% match with CO-031 (submitted 2024-11-12) - similar scope and work description",
    },
    lineItems: [
      { description: "Rock excavation", unit: "m³", quantity: 150, rate: 850, amount: 127500 },
      { description: "Rock breaking", unit: "m³", quantity: 150, rate: 450, amount: 67500 },
      { description: "Disposal", unit: "m³", quantity: 150, rate: 263, amount: 39500 },
    ],
  };

  const auditTrail = [
    { id: 1, event: "CO uploaded by John Smith", time: "2024-05-15 09:30", user: "John Smith" },
    { id: 2, event: "AI extraction completed", time: "2024-05-15 09:31", user: "System" },
    { id: 3, event: "2 pricing flags raised", time: "2024-05-15 09:31", user: "System" },
    { id: 4, event: "Duplicate warning: matches CO-031", time: "2024-05-15 09:31", user: "System" },
    { id: 5, event: "Status changed to Under Review", time: "2024-05-15 10:15", user: "Sarah Jones" },
  ];

  const daysUntilDue = Math.ceil((new Date(changeOrder.responseDueDate).getTime() - Date.now()) / (1000 * 60 * 60 * 24));

  return (
    <div className="p-8">
      <div className="mb-8">
        <Link href="/change-orders" className="flex items-center gap-2 text-text-muted hover:text-primary-accent font-body mb-4">
          <ArrowLeft className="h-4 w-4" />
          Back to Change Orders
        </Link>
        <div className="flex justify-between items-start">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <h1 className="font-display text-4xl text-primary-accent">{changeOrder.coNumber}</h1>
              <span className={`px-3 py-1 rounded text-sm font-body border ${
                changeOrder.riskLevel === 'high' ? 'bg-danger/10 text-danger border-danger' :
                changeOrder.riskLevel === 'medium' ? 'bg-warning/10 text-warning border-warning' :
                'bg-success/10 text-success border-success'
              }`}>
                {changeOrder.riskLevel.toUpperCase()} RISK
              </span>
            </div>
            <p className="font-display text-2xl text-text-primary">{changeOrder.title}</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column - Document Viewer */}
        <div className="lg:col-span-2 space-y-6">
          {/* Key Details */}
          <div className="bg-primary-surface p-6 rounded shadow-hard border border-text-muted">
            <h2 className="font-display text-2xl text-primary-accent mb-6 flex items-center gap-2">
              <FileText className="h-6 w-6" />
              Change Order Details
            </h2>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="font-body text-sm text-text-muted mb-1">Project</p>
                <Link href={`/projects/${changeOrder.projectId}`} className="font-body text-primary-accent hover:underline">
                  {changeOrder.project}
                </Link>
              </div>
              <div>
                <p className="font-body text-sm text-text-muted mb-1">Claimant</p>
                <p className="font-body text-text-primary">{changeOrder.claimant}</p>
              </div>
              <div>
                <p className="font-body text-sm text-text-muted mb-1">Employer Ref</p>
                <p className="font-mono text-text-primary">{changeOrder.employerRef}</p>
              </div>
              <div>
                <p className="font-body text-sm text-text-muted mb-1">Contract Clause</p>
                <p className="font-mono text-text-primary">{changeOrder.contractClause}</p>
              </div>
              <div>
                <p className="font-body text-sm text-text-muted mb-1">Date of Instruction</p>
                <p className="font-mono text-text-primary">{changeOrder.dateOfInstruction}</p>
              </div>
              <div>
                <p className="font-body text-sm text-text-muted mb-1">Date Submitted</p>
                <p className="font-mono text-text-primary">{changeOrder.dateSubmitted}</p>
              </div>
            </div>
          </div>

          {/* Cost & Time Impact */}
          <div className="grid grid-cols-2 gap-6">
            <div className="bg-primary-surface p-6 rounded shadow-hard border border-text-muted">
              <p className="font-body text-sm text-text-muted mb-2">Cost Impact</p>
              <p className="font-mono text-3xl text-primary-accent mb-2">{formatZAR(changeOrder.costImpact)}</p>
              {changeOrder.pricingFlags.length > 0 && (
                <div className="flex items-center gap-2 text-warning text-sm">
                  <AlertTriangle className="h-4 w-4" />
                  {changeOrder.pricingFlags.length} pricing flags
                </div>
              )}
            </div>
            <div className="bg-primary-surface p-6 rounded shadow-hard border border-text-muted">
              <p className="font-body text-sm text-text-muted mb-2">Time Impact</p>
              <p className="font-mono text-3xl text-text-primary">{changeOrder.timeImpact} days</p>
            </div>
          </div>

          {/* Status & Deadline */}
          <div className="bg-primary-surface p-6 rounded shadow-hard border border-text-muted">
            <div className="flex justify-between items-center mb-4">
              <div>
                <p className="font-body text-sm text-text-muted mb-1">Status</p>
                <select className="bg-primary-bg border border-text-muted rounded px-4 py-2 font-body text-text-primary focus:outline-none focus:border-primary-accent">
                  <option value="draft">Draft</option>
                  <option value="submitted">Submitted</option>
                  <option value="under_review" selected>Under Review</option>
                  <option value="approved">Approved</option>
                  <option value="rejected">Rejected</option>
                  <option value="disputed">Disputed</option>
                </select>
              </div>
              <div className="text-right">
                <p className="font-body text-sm text-text-muted mb-1">Response Due</p>
                <p className={`font-mono text-xl ${daysUntilDue < 7 ? 'text-danger' : 'text-primary-accent'}`}>
                  {daysUntilDue} days
                </p>
                <p className="font-body text-sm text-text-muted">{changeOrder.responseDueDate}</p>
              </div>
            </div>
          </div>

          {/* Line Items */}
          <div className="bg-primary-surface p-6 rounded shadow-hard border border-text-muted">
            <h2 className="font-display text-2xl text-primary-accent mb-6">Line Items</h2>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="font-body text-sm text-text-muted border-b border-text-muted">
                    <th className="text-left pb-3">Description</th>
                    <th className="text-right pb-3">Unit</th>
                    <th className="text-right pb-3">Quantity</th>
                    <th className="text-right pb-3">Rate</th>
                    <th className="text-right pb-3">Amount</th>
                  </tr>
                </thead>
                <tbody>
                  {changeOrder.lineItems.map((item, index) => (
                    <tr key={index} className="font-body border-b border-text-muted/50">
                      <td className="py-3 text-text-primary">{item.description}</td>
                      <td className="py-3 text-right text-text-muted">{item.unit}</td>
                      <td className="py-3 text-right font-mono text-text-primary">{item.quantity}</td>
                      <td className="py-3 text-right font-mono text-primary-accent">{formatZAR(item.rate)}</td>
                      <td className="py-3 text-right font-mono text-primary-accent">{formatZAR(item.amount)}</td>
                    </tr>
                  ))}
                  <tr className="font-body font-semibold">
                    <td colSpan={4} className="py-3 text-right text-text-muted">Total</td>
                    <td className="py-3 text-right font-mono text-primary-accent text-xl">{formatZAR(changeOrder.costImpact)}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* AI Summary */}
          <div className="bg-primary-surface p-6 rounded shadow-hard border border-text-muted">
            <h2 className="font-display text-2xl text-primary-accent mb-4 flex items-center gap-2">
              <TrendingUp className="h-6 w-6" />
              AI Summary
            </h2>
            <p className="font-body text-text-primary">{changeOrder.aiSummary}</p>
          </div>
        </div>

        {/* Right Column - AI Panel */}
        <div className="space-y-6">
          {/* Pricing Flags */}
          {changeOrder.pricingFlags.length > 0 && (
            <div className="bg-primary-surface p-6 rounded shadow-hard border border-warning">
              <h2 className="font-display text-xl text-warning mb-4 flex items-center gap-2">
                <AlertTriangle className="h-5 w-5" />
                Pricing Flags
              </h2>
              <div className="space-y-4">
                {changeOrder.pricingFlags.map((flag, index) => (
                  <div key={index} className={`p-4 rounded border ${
                    flag.severity === 'critical' ? 'bg-danger/10 border-danger' : 'bg-warning/10 border-warning'
                  }`}>
                    <p className="font-body text-text-primary mb-2">{flag.item}</p>
                    <div className="flex justify-between items-center text-sm">
                      <span className="font-mono text-text-muted">Claimed: {formatZAR(flag.claimedRate)}</span>
                      <span className="font-mono text-text-muted">Benchmark: {formatZAR(flag.benchmarkRate)}</span>
                    </div>
                    <p className={`font-mono text-sm mt-2 ${
                      flag.severity === 'critical' ? 'text-danger' : 'text-warning'
                    }`}>
                      +{flag.variancePct}% variance
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Duplicate Warning */}
          {changeOrder.duplicateWarning.isDuplicate && (
            <div className="bg-primary-surface p-6 rounded shadow-hard border border-danger">
              <h2 className="font-display text-xl text-danger mb-4 flex items-center gap-2">
                <Shield className="h-5 w-5" />
                Duplicate Detected
              </h2>
              <p className="font-body text-text-primary mb-4">{changeOrder.duplicateWarning.reason}</p>
              <div className="flex items-center justify-between p-3 bg-danger/10 rounded border border-danger">
                <div>
                  <p className="font-mono text-danger">{changeOrder.duplicateWarning.duplicateOf}</p>
                  <p className="font-body text-sm text-text-muted">Confidence: {Math.round(changeOrder.duplicateWarning.confidence * 100)}%</p>
                </div>
                <Link href={`/change-orders/${changeOrder.duplicateWarning.duplicateOf}`} className="font-body text-primary-accent hover:underline text-sm">
                  View →
                </Link>
              </div>
            </div>
          )}

          {/* Audit Trail */}
          <div className="bg-primary-surface p-6 rounded shadow-hard border border-text-muted">
            <h2 className="font-display text-xl text-primary-accent mb-4 flex items-center gap-2">
              <Clock className="h-5 w-5" />
              Audit Trail
            </h2>
            <div className="space-y-4">
              {auditTrail.map((event) => (
                <div key={event.id} className="border-l-2 border-text-muted pl-4">
                  <p className="font-body text-text-primary">{event.event}</p>
                  <p className="font-body text-xs text-text-muted">{event.time} • {event.user}</p>
                </div>
              ))}
            </div>
          </div>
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
