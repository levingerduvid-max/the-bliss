import type { ReactNode } from "react";
import { Reveal } from "@/components/Reveal";

export function PageHero({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden border-b border-line bg-hero-glow pb-16 pt-36 sm:pt-44">
      <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-purple/20 blur-[100px]" />
      <div className="pointer-events-none absolute -right-24 top-32 h-72 w-72 rounded-full bg-blue/20 blur-[100px]" />
      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <Reveal>
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-blue">
            {eyebrow}
          </p>
          <h1 className="font-display max-w-3xl text-4xl uppercase leading-[1.05] text-white sm:text-5xl md:text-6xl">
            {title}
          </h1>
          {description && (
            <p className="mt-6 max-w-2xl text-lg text-white/60">{description}</p>
          )}
          {children}
        </Reveal>
      </div>
    </section>
  );
}
