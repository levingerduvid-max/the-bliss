"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";
import { registerForCompetition } from "@/app/competitions/actions";
import { Button } from "@/components/Button";

export function CompetitionRegisterForm({ competitionId }: { competitionId: string }) {
  const [open, setOpen] = useState(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setPending(true);
    setError(null);

    const formData = new FormData(e.currentTarget);
    const result = await registerForCompetition(competitionId, formData);

    setPending(false);
    if (result.success) {
      setSuccess(true);
    } else {
      setError(result.error ?? "Something went wrong. Please try again.");
    }
  }

  if (success) {
    return (
      <div className="mt-4 flex items-center gap-2 rounded-lg border border-lime/30 bg-lime/10 p-4 text-sm text-lime">
        <CheckCircle2 size={18} /> You&apos;re registered! We&apos;ll follow up with next steps.
      </div>
    );
  }

  if (!open) {
    return (
      <Button onClick={() => setOpen(true)} className="mt-4 w-fit">
        Register
      </Button>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mt-4 space-y-4 rounded-xl border border-line bg-white/[0.02] p-5"
    >
      {error && (
        <p className="rounded-lg border border-orange/40 bg-orange/10 p-3 text-sm text-orange">
          {error}
        </p>
      )}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div>
          <label htmlFor="comp-team" className="mb-1.5 block text-xs font-medium text-white/60">
            Team / Act Name (optional)
          </label>
          <input
            id="comp-team"
            name="team_name"
            type="text"
            className="focus-ring w-full rounded-lg border border-line bg-white/[0.03] px-3 py-2.5 text-sm text-white"
          />
        </div>
        <div>
          <label htmlFor="comp-contact" className="mb-1.5 block text-xs font-medium text-white/60">
            Contact Name
          </label>
          <input
            id="comp-contact"
            name="contact_name"
            type="text"
            required
            className="focus-ring w-full rounded-lg border border-line bg-white/[0.03] px-3 py-2.5 text-sm text-white"
          />
        </div>
      </div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div>
          <label htmlFor="comp-email" className="mb-1.5 block text-xs font-medium text-white/60">
            Email
          </label>
          <input
            id="comp-email"
            name="email"
            type="email"
            required
            className="focus-ring w-full rounded-lg border border-line bg-white/[0.03] px-3 py-2.5 text-sm text-white"
          />
        </div>
        <div>
          <label htmlFor="comp-phone" className="mb-1.5 block text-xs font-medium text-white/60">
            Phone (optional)
          </label>
          <input
            id="comp-phone"
            name="phone"
            type="tel"
            className="focus-ring w-full rounded-lg border border-line bg-white/[0.03] px-3 py-2.5 text-sm text-white"
          />
        </div>
      </div>
      <div>
        <label htmlFor="comp-members" className="mb-1.5 block text-xs font-medium text-white/60">
          Team Members (optional)
        </label>
        <textarea
          id="comp-members"
          name="members"
          rows={2}
          placeholder="One name per line"
          className="focus-ring w-full rounded-lg border border-line bg-white/[0.03] px-3 py-2.5 text-sm text-white"
        />
      </div>
      <button
        type="submit"
        disabled={pending}
        className="focus-ring flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-blue to-purple px-6 py-3 text-sm font-semibold text-ink transition-all hover:shadow-glow-purple disabled:opacity-60 sm:w-auto"
      >
        {pending ? <Loader2 size={16} className="animate-spin" /> : "Submit Registration"}
      </button>
    </form>
  );
}
