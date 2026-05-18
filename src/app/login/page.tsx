"use client";

import Link from "next/link";
import { GlassCard } from "@/components/ui/glass-card";

export default function LoginPage() {
  return (
    <section className="mx-auto flex min-h-[70vh] max-w-md flex-col justify-center px-4 py-16">
      <GlassCard className="w-full" title="Researcher Sign In" subtitle="Firebase Auth — configure in production">
        <form
          className="space-y-4"
          onSubmit={(e) => {
            e.preventDefault();
            window.location.href = "/dashboard";
          }}
        >
          <label className="block text-sm">
            Email
            <input
              type="email"
              required
              className="mt-1 w-full rounded-xl border border-[var(--pmdd-border)] bg-[var(--pmdd-surface)] px-4 py-2 text-sm"
              placeholder="researcher@university.edu"
            />
          </label>
          <label className="block text-sm">
            Password
            <input
              type="password"
              required
              className="mt-1 w-full rounded-xl border border-[var(--pmdd-border)] bg-[var(--pmdd-surface)] px-4 py-2 text-sm"
            />
          </label>
          <button type="submit" className="btn-primary w-full">
            Sign in (demo)
          </button>
        </form>
        <span className="mt-4 block text-center text-xs opacity-60">
          Demo mode skips authentication.{" "}
          <Link href="/dashboard" className="text-cyan-400 hover:underline">
            Continue to dashboard
          </Link>
        </span>
      </GlassCard>
    </section>
  );
}
