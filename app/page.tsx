import React from "react";
import Link from "next/link";
import { ArrowRight, Check, Shield, Zap, AlertTriangle, Clock, TrendingUp } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-primary-bg">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 lg:py-32">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="font-display text-5xl lg:text-7xl font-normal text-primary-accent mb-6 leading-tight">
              Stop Losing Money on Change Orders.
            </h1>
            <p className="font-body text-xl lg:text-2xl text-text-muted mb-8 max-w-2xl mx-auto">
              ChangeGuard reads your variation order PDFs, flags overpriced claims, catches duplicates,
              and tracks your exposure — automatically. Built for SA contractors.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <Link
                href="/signup"
                className="inline-flex items-center justify-center px-8 py-4 bg-primary-accent text-primary-bg font-body font-semibold rounded hover:bg-yellow-400 transition-colors"
              >
                Start Free Trial
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
              <Link
                href="#demo"
                className="inline-flex items-center justify-center px-8 py-4 bg-primary-surface text-text-primary font-body font-semibold rounded border border-text-muted hover:border-primary-accent transition-colors"
              >
                Book a Demo
              </Link>
            </div>
            <p className="font-mono text-sm text-text-muted">
              JBCC • FIDIC • NEC • GCC Contracts | PoPIA Compliant | ZAR-native pricing
            </p>
          </div>
        </div>
      </section>

      {/* Pain Stats Bar */}
      <section className="bg-primary-surface py-8 border-y border-text-muted">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <p className="font-display text-4xl text-primary-accent mb-2">30%</p>
              <p className="font-body text-text-muted">of cost overruns trace to change orders</p>
            </div>
            <div>
              <p className="font-display text-4xl text-primary-accent mb-2">R2.3M</p>
              <p className="font-body text-text-muted">average unrecovered exposure per project</p>
            </div>
            <div>
              <p className="font-display text-4xl text-primary-accent mb-2">47%</p>
              <p className="font-body text-text-muted">of disputes involve duplicate or late claims</p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="font-display text-4xl text-text-primary text-center mb-12">
            How It Works
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-accent rounded flex items-center justify-center mx-auto mb-4">
                <UploadIcon className="h-8 w-8 text-primary-bg" />
              </div>
              <h3 className="font-display text-2xl text-primary-accent mb-2">1. Upload</h3>
              <p className="font-body text-text-muted">
                Upload PDF or forward email
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-accent rounded flex items-center justify-center mx-auto mb-4">
                <Zap className="h-8 w-8 text-primary-bg" />
              </div>
              <h3 className="font-display text-2xl text-primary-accent mb-2">2. AI Extracts</h3>
              <p className="font-body text-text-muted">
                AI extracts & flags
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-accent rounded flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="h-8 w-8 text-primary-bg" />
              </div>
              <h3 className="font-display text-2xl text-primary-accent mb-2">3. Dashboard</h3>
              <p className="font-body text-text-muted">
                Dashboard tracks exposure
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 bg-primary-surface">
        <div className="container mx-auto px-4">
          <h2 className="font-display text-4xl text-text-primary text-center mb-12">
            Features
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            <FeatureCard
              icon={<Shield className="h-6 w-6 text-primary-accent" />}
              title="AI Extraction"
              description="JBCC/FIDIC aware extraction from PDFs and emails"
            />
            <FeatureCard
              icon={<AlertTriangle className="h-6 w-6 text-primary-accent" />}
              title="Duplicate Detection"
              description="Catch duplicate and near-duplicate claims automatically"
            />
            <FeatureCard
              icon={<TrendingUp className="h-6 w-6 text-primary-accent" />}
              title="Pricing Benchmarking"
              description="SA unit rates comparison against ASAQS benchmarks"
            />
            <FeatureCard
              icon={<Clock className="h-6 w-6 text-primary-accent" />}
              title="Deadline Tracking"
              description="Automated alerts for response due dates"
            />
            <FeatureCard
              icon={<TrendingUp className="h-6 w-6 text-primary-accent" />}
              title="Exposure Dashboard"
              description="Live ZAR totals across all projects"
            />
            <FeatureCard
              icon={<Shield className="h-6 w-6 text-primary-accent" />}
              title="PoPIA Compliant"
              description="Secure data handling with SA compliance"
            />
          </div>
        </div>
      </section>

      {/* Pricing Table */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="font-display text-4xl text-text-primary text-center mb-12">
            Pricing
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <PricingCard
              plan="Starter"
              price="R2,500"
              period="/mo"
              features={[
                "Up to 5 projects",
                "50 COs/month",
                "Basic AI extraction",
                "Email support",
              ]}
              cta="Start Free Trial"
            />
            <PricingCard
              plan="Professional"
              price="R5,000"
              period="/mo"
              features={[
                "Up to 20 projects",
                "Unlimited COs",
                "Email ingestion",
                "Priority support",
              ]}
              cta="Start Free Trial"
              featured
            />
            <PricingCard
              plan="Enterprise"
              price="R8,000"
              period="/mo"
              features={[
                "Unlimited projects",
                "API access",
                "Custom contract templates",
                "Dedicated support",
              ]}
              cta="Contact Sales"
            />
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="py-20 bg-primary-surface">
        <div className="container mx-auto px-4">
          <h2 className="font-display text-4xl text-text-primary text-center mb-12">
            Trusted by SA Construction Leaders
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <Testimonial
              name="John Smith"
              role="Project Manager, BuildCo"
              quote="ChangeGuard helped us recover R1.2M in change orders we would have missed. The duplicate detection alone pays for itself."
            />
            <Testimonial
              name="Sarah van der Berg"
              role="QS Director, QuantPro"
              quote="Finally, a tool that understands SA contracts and pricing. The AI extraction is remarkably accurate for JBCC variations."
            />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="font-display text-4xl text-text-primary text-center mb-12">
            FAQ
          </h2>
          <div className="max-w-3xl mx-auto space-y-4">
            <FAQItem
              question="What contracts does it support?"
              answer="We support JBCC, FIDIC, NEC3/4, and GCC contracts. Our AI is trained on SA-specific contract language and clause references."
            />
            <FAQItem
              question="Is my data secure?"
              answer="Yes. We use Supabase South Africa region (af-south-1) with Row Level Security. All data is encrypted at rest and in transit. We're PoPIA compliant."
            />
            <FAQItem
              question="Can I import existing spreadsheets?"
              answer="Yes, you can bulk import change orders from CSV or Excel. Our AI will analyze them for duplicates and pricing flags."
            />
            <FAQItem
              question="Does it integrate with Buildsmart or CANDY?"
              answer="We're working on integrations. Contact us for custom API access to build integrations with your existing systems."
            />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-primary-surface border-t border-text-muted">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div>
              <h3 className="font-display text-2xl text-primary-accent mb-2">ChangeGuard</h3>
              <p className="font-body text-sm text-text-muted">
                AI Change Order Management for South African Contractors
              </p>
            </div>
            <div className="flex gap-6">
              <Link href="/privacy" className="font-body text-sm text-text-muted hover:text-primary-accent">
                Privacy Policy
              </Link>
              <Link href="/paia" className="font-body text-sm text-text-muted hover:text-primary-accent">
                PAIA Manual
              </Link>
              <Link href="/terms" className="font-body text-sm text-text-muted hover:text-primary-accent">
                Terms
              </Link>
              <Link href="/contact" className="font-body text-sm text-text-muted hover:text-primary-accent">
                Contact
              </Link>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-text-muted text-center">
            <p className="font-body text-sm text-text-muted">
              ChangeGuard is not a substitute for professional quantity surveying advice.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="bg-primary-bg p-6 rounded shadow-hard border border-text-muted">
      <div className="mb-4">{icon}</div>
      <h3 className="font-display text-xl text-primary-accent mb-2">{title}</h3>
      <p className="font-body text-text-muted">{description}</p>
    </div>
  );
}

function PricingCard({ plan, price, period, features, cta, featured }: {
  plan: string;
  price: string;
  period: string;
  features: string[];
  cta: string;
  featured?: boolean;
}) {
  return (
    <div className={`bg-primary-bg p-8 rounded shadow-hard border ${featured ? 'border-primary-accent' : 'border-text-muted'}`}>
      <h3 className="font-display text-2xl text-primary-accent mb-2">{plan}</h3>
      <div className="flex items-baseline gap-1 mb-4">
        <span className="font-mono text-3xl text-text-primary">{price}</span>
        <span className="font-body text-text-muted">{period}</span>
      </div>
      <ul className="space-y-3 mb-6">
        {features.map((feature) => (
          <li key={feature} className="flex items-start gap-2">
            <Check className="h-5 w-5 text-success flex-shrink-0 mt-0.5" />
            <span className="font-body text-text-muted">{feature}</span>
          </li>
        ))}
      </ul>
      <Link
        href="/signup"
        className={`block text-center px-6 py-3 rounded font-body font-semibold transition-colors ${
          featured
            ? 'bg-primary-accent text-primary-bg hover:bg-yellow-400'
            : 'bg-primary-surface text-text-primary border border-text-muted hover:border-primary-accent'
        }`}
      >
        {cta}
      </Link>
    </div>
  );
}

function Testimonial({ name, role, quote }: { name: string; role: string; quote: string }) {
  return (
    <div className="bg-primary-bg p-6 rounded shadow-hard border border-text-muted">
      <p className="font-body text-text-primary mb-4 italic">&quot;{quote}&quot;</p>
      <div>
        <p className="font-body font-semibold text-primary-accent">{name}</p>
        <p className="font-body text-sm text-text-muted">{role}</p>
      </div>
    </div>
  );
}

function FAQItem({ question, answer }: { question: string; answer: string }) {
  return (
    <div className="bg-primary-surface p-6 rounded border border-text-muted">
      <h3 className="font-display text-xl text-primary-accent mb-2">{question}</h3>
      <p className="font-body text-text-muted">{answer}</p>
    </div>
  );
}

function UploadIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="17 8 12 3 7 8" />
      <line x1="12" x2="12" y1="3" y2="15" />
    </svg>
  );
}
