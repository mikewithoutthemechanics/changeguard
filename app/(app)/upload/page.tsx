"use client";

import { useState } from "react";
import { Upload as UploadIcon, FileText, X, Check, AlertTriangle } from "lucide-react";

export const dynamic = 'force-dynamic'

export default function UploadPage() {
  const [files, setFiles] = useState<File[]>([]);
  const [selectedProject, setSelectedProject] = useState("");
  const [processing, setProcessing] = useState(false);
  const [extractionResults, setExtractionResults] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  const projects = [
    { id: 1, name: "Johannesburg Tower Development" },
    { id: 2, name: "Cape Town Logistics Hub" },
    { id: 3, name: "Durban Port Expansion" },
  ];

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const droppedFiles = Array.from(e.dataTransfer.files).filter(
      (file) => file.type === "application/pdf"
    );
    setFiles((prev) => [...prev, ...droppedFiles]);
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const selectedFiles = Array.from(e.target.files).filter(
        (file) => file.type === "application/pdf"
      );
      setFiles((prev) => [...prev, ...selectedFiles]);
    }
  };

  const removeFile = (index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const handleUpload = async () => {
    if (!selectedProject || files.length === 0) {
      setError("Please select a project and upload at least one PDF");
      return;
    }

    setProcessing(true);
    setError(null);

    try {
      // Simulate upload and extraction
      await new Promise((resolve) => setTimeout(resolve, 2000));

      // Mock extraction result
      setExtractionResults({
        coNumber: "CO-048",
        title: "Additional excavation for unforeseen rock",
        costImpact: 234500,
        timeImpact: 14,
        contractClause: "JBCC 26.1",
        riskLevel: "high",
        pricingFlags: [
          {
            item: "Formwork to columns",
            claimedRate: 4200,
            benchmarkRate: 2800,
            variancePct: 50,
            severity: "critical",
          },
        ],
        lineItems: [
          { description: "Rock excavation", unit: "m³", quantity: 150, rate: 850, amount: 127500 },
          { description: "Rock breaking", unit: "m³", quantity: 150, rate: 450, amount: 67500 },
        ],
      });
    } catch (err) {
      setError("Failed to process upload. Please try again.");
    } finally {
      setProcessing(false);
    }
  };

  const handleSave = async () => {
    setProcessing(true);
    try {
      // Simulate saving to database
      await new Promise((resolve) => setTimeout(resolve, 1000));
      window.location.href = `/change-orders/new`;
    } catch (err) {
      setError("Failed to save change order. Please try again.");
    } finally {
      setProcessing(false);
    }
  };

  return (
    <div className="p-8">
      <h1 className="font-display text-4xl text-primary-accent mb-8">Upload Change Order</h1>

      {!extractionResults ? (
        <div className="max-w-3xl">
          {/* Project Selector */}
          <div className="mb-8">
            <label className="block font-body text-sm text-text-muted mb-2">
              Select Project
            </label>
            <select
              value={selectedProject}
              onChange={(e) => setSelectedProject(e.target.value)}
              className="w-full px-4 py-3 bg-primary-surface border border-text-muted rounded text-text-primary font-body focus:outline-none focus:border-primary-accent"
            >
              <option value="">Choose a project...</option>
              {projects.map((project) => (
                <option key={project.id} value={project.id}>
                  {project.name}
                </option>
              ))}
            </select>
          </div>

          {/* Drop Zone */}
          <div
            onDrop={handleDrop}
            onDragOver={(e) => e.preventDefault()}
            className="border-2 border-dashed border-text-muted rounded-lg p-12 text-center hover:border-primary-accent transition-colors cursor-pointer"
          >
            <UploadIcon className="h-12 w-12 text-text-muted mx-auto mb-4" />
            <p className="font-body text-text-primary mb-2">
              Drop change order PDFs here
            </p>
            <p className="font-body text-sm text-text-muted mb-4">
              or click to browse
            </p>
            <input
              type="file"
              accept=".pdf"
              multiple
              onChange={handleFileSelect}
              className="hidden"
              id="file-input"
            />
            <label
              htmlFor="file-input"
              className="inline-block px-6 py-3 bg-primary-surface border border-text-muted rounded font-body font-semibold hover:border-primary-accent cursor-pointer"
            >
              Select Files
            </label>
          </div>

          {/* File List */}
          {files.length > 0 && (
            <div className="mt-6 space-y-3">
              {files.map((file, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-4 bg-primary-surface rounded border border-text-muted"
                >
                  <div className="flex items-center gap-3">
                    <FileText className="h-5 w-5 text-primary-accent" />
                    <div>
                      <p className="font-body text-text-primary">{file.name}</p>
                      <p className="font-body text-sm text-text-muted">
                        {(file.size / 1024 / 1024).toFixed(2)} MB
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => removeFile(index)}
                    className="p-2 hover:bg-danger/10 rounded text-text-muted hover:text-danger transition-colors"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* Upload Button */}
          {files.length > 0 && (
            <button
              onClick={handleUpload}
              disabled={processing || !selectedProject}
              className="mt-6 w-full px-6 py-4 bg-primary-accent text-primary-bg font-body font-semibold rounded hover:bg-yellow-400 transition-colors disabled:opacity-50"
            >
              {processing ? "Processing..." : "Process PDFs"}
            </button>
          )}

          {/* Email Info */}
          <div className="mt-8 p-6 bg-primary-surface rounded border border-text-muted">
            <h3 className="font-display text-xl text-primary-accent mb-2">
              Email Ingestion
            </h3>
            <p className="font-body text-text-muted mb-4">
              Forward change order emails to:
            </p>
            <code className="block p-3 bg-primary-bg rounded font-mono text-primary-accent text-sm">
              ingest@yourorg.changeguard.co.za
            </code>
          </div>

          {error && (
            <div className="mt-6 bg-danger/10 border border-danger text-danger px-4 py-3 rounded font-body">
              {error}
            </div>
          )}
        </div>
      ) : (
        /* Extraction Results */
        <div className="max-w-4xl">
          <div className="bg-success/10 border border-success text-success px-4 py-3 rounded mb-6 font-body flex items-center gap-2">
            <Check className="h-5 w-5" />
            Extraction complete. Review the results below.
          </div>

          <div className="bg-primary-surface p-6 rounded shadow-hard border border-text-muted mb-6">
            <h2 className="font-display text-2xl text-primary-accent mb-6">
              Extracted Data
            </h2>
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div>
                <p className="font-body text-sm text-text-muted mb-1">CO Number</p>
                <p className="font-mono text-text-primary">{extractionResults.coNumber}</p>
              </div>
              <div>
                <p className="font-body text-sm text-text-muted mb-1">Title</p>
                <p className="font-body text-text-primary">{extractionResults.title}</p>
              </div>
              <div>
                <p className="font-body text-sm text-text-muted mb-1">Cost Impact</p>
                <p className="font-mono text-2xl text-primary-accent">{formatZAR(extractionResults.costImpact)}</p>
              </div>
              <div>
                <p className="font-body text-sm text-text-muted mb-1">Time Impact</p>
                <p className="font-mono text-2xl text-text-primary">{extractionResults.timeImpact} days</p>
              </div>
              <div>
                <p className="font-body text-sm text-text-muted mb-1">Contract Clause</p>
                <p className="font-mono text-text-primary">{extractionResults.contractClause}</p>
              </div>
              <div>
                <p className="font-body text-sm text-text-muted mb-1">Risk Level</p>
                <span className={`px-3 py-1 rounded text-sm font-body ${
                  extractionResults.riskLevel === 'high' ? 'bg-danger/10 text-danger' :
                  extractionResults.riskLevel === 'medium' ? 'bg-warning/10 text-warning' :
                  'bg-success/10 text-success'
                }`}>
                  {extractionResults.riskLevel.toUpperCase()}
                </span>
              </div>
            </div>

            {/* Pricing Flags */}
            {extractionResults.pricingFlags.length > 0 && (
              <div className="mb-6 p-4 rounded border border-warning bg-warning/10">
                <h3 className="font-display text-lg text-warning mb-4 flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5" />
                  Pricing Flags
                </h3>
                {extractionResults.pricingFlags.map((flag: any, index: number) => (
                  <div key={index} className="mb-3 last:mb-0">
                    <p className="font-body text-text-primary">{flag.item}</p>
                    <p className="font-mono text-sm text-warning">
                      Claimed: {formatZAR(flag.claimedRate)} vs Benchmark: {formatZAR(flag.benchmarkRate)} (+{flag.variancePct}%)
                    </p>
                  </div>
                ))}
              </div>
            )}

            {/* Line Items */}
            <div>
              <h3 className="font-display text-lg text-primary-accent mb-4">Line Items</h3>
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
                    {extractionResults.lineItems.map((item: any, index: number) => (
                      <tr key={index} className="font-body border-b border-text-muted/50">
                        <td className="py-3 text-text-primary">{item.description}</td>
                        <td className="py-3 text-right text-text-muted">{item.unit}</td>
                        <td className="py-3 text-right font-mono text-text-primary">{item.quantity}</td>
                        <td className="py-3 text-right font-mono text-primary-accent">{formatZAR(item.rate)}</td>
                        <td className="py-3 text-right font-mono text-primary-accent">{formatZAR(item.amount)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <div className="flex gap-4">
            <button
              onClick={() => setExtractionResults(null)}
              className="flex-1 px-6 py-4 bg-primary-surface border border-text-muted text-text-primary font-body font-semibold rounded hover:border-primary-accent transition-colors"
            >
              Discard
            </button>
            <button
              onClick={handleSave}
              disabled={processing}
              className="flex-1 px-6 py-4 bg-primary-accent text-primary-bg font-body font-semibold rounded hover:bg-yellow-400 transition-colors disabled:opacity-50"
            >
              {processing ? "Saving..." : "Save to Project"}
            </button>
          </div>

          {error && (
            <div className="mt-6 bg-danger/10 border border-danger text-danger px-4 py-3 rounded font-body">
              {error}
            </div>
          )}
        </div>
      )}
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
