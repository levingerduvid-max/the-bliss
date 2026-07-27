import type { Metadata } from "next";
import { AlertCircle } from "lucide-react";
import { login } from "./actions";

export const metadata: Metadata = {
  title: "Admin Login",
  robots: { index: false, follow: false },
};

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;

  return (
    <div className="flex min-h-screen items-center justify-center bg-ink px-6">
      <div className="w-full max-w-sm">
        <div className="mb-8 text-center">
          <p className="font-display text-2xl tracking-wide text-white">
            THE <span className="text-gradient">BLISS</span>
          </p>
          <p className="mt-2 text-sm text-white/50">Admin Dashboard</p>
        </div>

        <form action={login} className="grain-card space-y-5 rounded-2xl border border-line p-7">
          {error && (
            <div className="flex items-start gap-2 rounded-lg border border-orange/40 bg-orange/10 p-3 text-sm text-orange">
              <AlertCircle size={16} className="mt-0.5 flex-shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <div>
            <label htmlFor="email" className="mb-2 block text-sm font-medium text-white/70">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              autoComplete="email"
              className="focus-ring w-full rounded-lg border border-line bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-white/40"
              placeholder="you@example.com"
            />
          </div>

          <div>
            <label htmlFor="password" className="mb-2 block text-sm font-medium text-white/70">
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              required
              autoComplete="current-password"
              className="focus-ring w-full rounded-lg border border-line bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-white/40"
              placeholder="••••••••"
            />
          </div>

          <button
            type="submit"
            className="focus-ring w-full rounded-full bg-gradient-to-r from-blue to-purple px-6 py-3.5 text-sm font-semibold text-ink transition-all hover:shadow-glow-purple"
          >
            Log In
          </button>
        </form>

        <p className="mt-6 text-center text-xs text-white/40">
          Accounts are created by an Owner from Supabase or the admin dashboard — there&apos;s no
          public sign-up.
        </p>
      </div>
    </div>
  );
}
