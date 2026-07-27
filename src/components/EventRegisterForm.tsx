"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";
import { registerForEvent } from "@/app/events/actions";

export function EventRegisterForm({
  eventId,
  eventSlug,
  spotsLeft,
}: {
  eventId: string;
  eventSlug: string;
  spotsLeft: number;
}) {
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setPending(true);
    setError(null);

    const formData = new FormData(e.currentTarget);
    const result = await registerForEvent(eventId, eventSlug, formData);

    setPending(false);
    if (result.success) {
      setSuccess(true);
    } else {
      setError(result.error ?? "Something went wrong. Please try again.");
    }
  }

  if (success) {
    return (
      <div className="flex flex-col items-center gap-3 rounded-xl border border-lime/30 bg-lime/10 p-6 text-center">
        <CheckCircle2 className="text-lime" size={28} />
        <p className="text-sm text-white">You&apos;re registered! See you there.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && (
        <p className="rounded-lg border border-orange/40 bg-orange/10 p-3 text-sm text-orange">
          {error}
        </p>
      )}
      <div>
        <label htmlFor="reg-name" className="mb-1.5 block text-xs font-medium text-white/60">
          Name
        </label>
        <input
          id="reg-name"
          name="name"
          type="text"
          required
          className="focus-ring w-full rounded-lg border border-line bg-white/[0.03] px-3 py-2.5 text-sm text-white"
        />
      </div>
      <div>
        <label htmlFor="reg-email" className="mb-1.5 block text-xs font-medium text-white/60">
          Email
        </label>
        <input
          id="reg-email"
          name="email"
          type="email"
          required
          className="focus-ring w-full rounded-lg border border-line bg-white/[0.03] px-3 py-2.5 text-sm text-white"
        />
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label htmlFor="reg-phone" className="mb-1.5 block text-xs font-medium text-white/60">
            Phone (optional)
          </label>
          <input
            id="reg-phone"
            name="phone"
            type="tel"
            className="focus-ring w-full rounded-lg border border-line bg-white/[0.03] px-3 py-2.5 text-sm text-white"
          />
        </div>
        <div>
          <label htmlFor="reg-party" className="mb-1.5 block text-xs font-medium text-white/60">
            Party Size
          </label>
          <input
            id="reg-party"
            name="party_size"
            type="number"
            min={1}
            max={Math.max(spotsLeft, 1)}
            defaultValue={1}
            className="focus-ring w-full rounded-lg border border-line bg-white/[0.03] px-3 py-2.5 text-sm text-white"
          />
        </div>
      </div>
      <button
        type="submit"
        disabled={pending}
        className="focus-ring flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-blue to-purple px-6 py-3 text-sm font-semibold text-ink transition-all hover:shadow-glow-purple disabled:opacity-60"
      >
        {pending ? <Loader2 size={16} className="animate-spin" /> : "Confirm Registration"}
      </button>
    </form>
  );
}
