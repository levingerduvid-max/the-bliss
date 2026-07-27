"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2 } from "lucide-react";

const reasons = [
  "General Inquiry",
  "Classes",
  "Competitions",
  "Volunteering",
  "Partnerships",
  "Studio Booking",
];

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="grain-card flex flex-col items-center gap-4 rounded-2xl border border-lime/30 p-10 text-center">
        <CheckCircle2 className="text-lime" size={36} />
        <h3 className="font-display text-xl text-white">Message Sent</h3>
        <p className="text-white/60">
          Thanks for reaching out — someone from our team will get back to you within 1-2
          business days.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="grain-card space-y-5 rounded-2xl border border-line p-7 sm:p-8">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-2 block text-sm font-medium text-white/70">
            Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            className="focus-ring w-full rounded-lg border border-line bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-white/40"
            placeholder="Your full name"
          />
        </div>
        <div>
          <label htmlFor="email" className="mb-2 block text-sm font-medium text-white/70">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            className="focus-ring w-full rounded-lg border border-line bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-white/40"
            placeholder="you@example.com"
          />
        </div>
      </div>

      <div>
        <label htmlFor="reason" className="mb-2 block text-sm font-medium text-white/70">
          I&apos;m reaching out about
        </label>
        <select
          id="reason"
          name="reason"
          className="focus-ring w-full rounded-lg border border-line bg-white/[0.03] px-4 py-3 text-sm text-white"
          defaultValue={reasons[0]}
        >
          {reasons.map((r) => (
            <option key={r} value={r} className="bg-surface">
              {r}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="message" className="mb-2 block text-sm font-medium text-white/70">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          className="focus-ring w-full rounded-lg border border-line bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-white/40"
          placeholder="Tell us a bit about what you're looking for..."
        />
      </div>

      <button
        type="submit"
        className="focus-ring w-full rounded-full bg-gradient-to-r from-blue to-purple px-6 py-3.5 text-sm font-semibold text-ink transition-all hover:shadow-glow-purple sm:w-auto"
      >
        Send Message
      </button>
    </form>
  );
}
