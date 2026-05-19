"use client";

import { useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";

export default function SignupPage() {
  const [fullName, setFullName] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [plan, setPlan] = useState("starter");
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    if (!acceptTerms) {
      setError("You must accept the terms and conditions");
      setLoading(false);
      return;
    }

    const supabase = createClient();
    if (!supabase) {
      setError("Supabase not configured");
      setLoading(false);
      return;
    }

    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: fullName,
          company_name: companyName,
          plan,
        },
        emailRedirectTo: `${window.location.origin}/auth/callback`,
      },
    });

    if (error) {
      setError(error.message);
      setLoading(false);
    } else {
      window.location.href = "/dashboard";
    }
  };

  const handleGoogleSignup = async () => {
    setLoading(true);
    setError(null);

    const supabase = createClient();
    if (!supabase) {
      setError("Supabase not configured");
      setLoading(false);
      return;
    }

    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${window.location.origin}/auth/callback`,
      },
    });

    if (error) {
      setError(error.message);
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md px-4">
      <div className="bg-primary-surface p-8 rounded shadow-hard border border-text-muted">
        <h1 className="font-display text-3xl text-primary-accent mb-2 text-center">
          Get Started
        </h1>
        <p className="font-body text-text-muted text-center mb-8">
          14-day free trial, no credit card required
        </p>

        {error && (
          <div className="bg-danger/10 border border-danger text-danger px-4 py-3 rounded mb-6 font-body text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSignup} className="space-y-4">
          <div>
            <label htmlFor="fullName" className="block font-body text-sm text-text-muted mb-2">
              Full Name
            </label>
            <input
              id="fullName"
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="w-full px-4 py-3 bg-primary-bg border border-text-muted rounded text-text-primary font-body focus:outline-none focus:border-primary-accent"
              required
            />
          </div>

          <div>
            <label htmlFor="companyName" className="block font-body text-sm text-text-muted mb-2">
              Company Name
            </label>
            <input
              id="companyName"
              type="text"
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
              className="w-full px-4 py-3 bg-primary-bg border border-text-muted rounded text-text-primary font-body focus:outline-none focus:border-primary-accent"
              required
            />
          </div>

          <div>
            <label htmlFor="email" className="block font-body text-sm text-text-muted mb-2">
              Email
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 bg-primary-bg border border-text-muted rounded text-text-primary font-body focus:outline-none focus:border-primary-accent"
              required
            />
          </div>

          <div>
            <label htmlFor="password" className="block font-body text-sm text-text-muted mb-2">
              Password
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 bg-primary-bg border border-text-muted rounded text-text-primary font-body focus:outline-none focus:border-primary-accent"
              required
              minLength={8}
            />
          </div>

          <div>
            <label className="block font-body text-sm text-text-muted mb-2">
              Select Plan
            </label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: "starter", name: "Starter", price: "R2,500" },
                { id: "professional", name: "Professional", price: "R5,000" },
                { id: "enterprise", name: "Enterprise", price: "R8,000" },
              ].map((p) => (
                <label
                  key={p.id}
                  className={`cursor-pointer p-3 rounded border text-center transition-colors ${
                    plan === p.id
                      ? "border-primary-accent bg-primary-accent/10"
                      : "border-text-muted bg-primary-bg hover:border-text-muted"
                  }`}
                >
                  <input
                    type="radio"
                    name="plan"
                    value={p.id}
                    checked={plan === p.id}
                    onChange={(e) => setPlan(e.target.value)}
                    className="sr-only"
                  />
                  <div className="font-display text-lg text-primary-accent">{p.name}</div>
                  <div className="font-mono text-xs text-text-muted">{p.price}/mo</div>
                </label>
              ))}
            </div>
          </div>

          <div className="flex items-start gap-2">
            <input
              type="checkbox"
              id="terms"
              checked={acceptTerms}
              onChange={(e) => setAcceptTerms(e.target.checked)}
              className="mt-1"
              required
            />
            <label htmlFor="terms" className="font-body text-sm text-text-muted">
              I accept the{" "}
              <Link href="/terms" className="text-primary-accent hover:underline">
                Terms & Conditions
              </Link>{" "}
              and consent to PoPIA data processing
            </label>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full px-4 py-3 bg-primary-accent text-primary-bg font-body font-semibold rounded hover:bg-yellow-400 transition-colors disabled:opacity-50"
          >
            {loading ? "Creating account..." : "Start Free Trial"}
          </button>
        </form>

        <div className="mt-6">
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-text-muted"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-primary-surface text-text-muted font-body">Or continue with</span>
            </div>
          </div>

          <button
            onClick={handleGoogleSignup}
            disabled={loading}
            className="mt-4 w-full px-4 py-3 bg-primary-bg border border-text-muted rounded font-body font-semibold hover:border-primary-accent transition-colors disabled:opacity-50"
          >
            Google
          </button>
        </div>

        <p className="mt-6 text-center font-body text-sm text-text-muted">
          Already have an account?{" "}
          <Link href="/login" className="text-primary-accent hover:underline">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
