"use client";

import { useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const supabase = createClient();
    if (!supabase) {
      setError("Supabase not configured");
      setLoading(false);
      return;
    }

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      setError(error.message);
      setLoading(false);
    } else {
      window.location.href = "/dashboard";
    }
  };

  const handleGoogleLogin = async () => {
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
          Welcome Back
        </h1>
        <p className="font-body text-text-muted text-center mb-8">
          Sign in to manage your change orders
        </p>

        {error && (
          <div className="bg-danger/10 border border-danger text-danger px-4 py-3 rounded mb-6 font-body text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-4">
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
            />
          </div>

          <div className="text-right">
            <Link href="/forgot-password" className="font-body text-sm text-primary-accent hover:underline">
              Forgot password?
            </Link>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full px-4 py-3 bg-primary-accent text-primary-bg font-body font-semibold rounded hover:bg-yellow-400 transition-colors disabled:opacity-50"
          >
            {loading ? "Signing in..." : "Sign In"}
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
            onClick={handleGoogleLogin}
            disabled={loading}
            className="mt-4 w-full px-4 py-3 bg-primary-bg border border-text-muted rounded font-body font-semibold hover:border-primary-accent transition-colors disabled:opacity-50"
          >
            Google
          </button>
        </div>

        <p className="mt-6 text-center font-body text-sm text-text-muted">
          Don't have an account?{" "}
          <Link href="/signup" className="text-primary-accent hover:underline">
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
}
