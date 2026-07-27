"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, Check, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { subscribeToNewsletter } from "@/app/actions";

export function NewsletterForm({ compact = false }: { compact?: boolean }) {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!email || pending) return;

    setPending(true);
    setError(null);
    const result = await subscribeToNewsletter(email);
    setPending(false);

    if (result.success) {
      setSubmitted(true);
    } else {
      setError(result.error ?? "Something went wrong. Please try again.");
    }
  }

  if (submitted) {
    return (
      <div className="flex items-center gap-2 rounded-full border border-lime/40 bg-lime/10 px-4 py-3 text-sm text-lime">
        <Check size={16} /> You&apos;re on the list!
      </div>
    );
  }

  return (
    <div>
      <form onSubmit={handleSubmit} className={cn("flex gap-2", compact ? "flex-col" : "flex-col sm:flex-row")}>
        <label htmlFor="newsletter-email" className="sr-only">
          Email address
        </label>
        <input
          id="newsletter-email"
          type="email"
          required
          placeholder="Your email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="focus-ring w-full rounded-full border border-line bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-white/40"
        />
        <button
          type="submit"
          disabled={pending}
          className="focus-ring flex items-center justify-center gap-2 whitespace-nowrap rounded-full bg-gradient-to-r from-blue to-purple px-5 py-3 text-sm font-semibold text-ink transition-all hover:shadow-glow-purple disabled:opacity-60"
        >
          {pending ? <Loader2 size={16} className="animate-spin" /> : <>Subscribe <ArrowRight size={16} /></>}
        </button>
      </form>
      {error && <p className="mt-2 text-sm text-orange">{error}</p>}
    </div>
  );
}
