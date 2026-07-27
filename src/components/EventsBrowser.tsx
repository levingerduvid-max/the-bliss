"use client";

import { useMemo, useState } from "react";
import type { EventItem } from "@/data/events";
import type { Category } from "@/data/categories";
import { categories } from "@/data/categories";
import { EventCard } from "@/components/EventCard";
import { Reveal } from "@/components/Reveal";
import { cn } from "@/lib/utils";

export function EventsBrowser({ events }: { events: EventItem[] }) {
  const [active, setActive] = useState<Category | "All">("All");

  const filtered = useMemo(() => {
    if (active === "All") return events;
    return events.filter((e) => e.category === active);
  }, [events, active]);

  return (
    <div>
      <div className="scrollbar-none mb-12 flex gap-3 overflow-x-auto pb-2">
        {(["All", ...categories] as const).map((cat) => (
          <button
            key={cat}
            onClick={() => setActive(cat)}
            className={cn(
              "focus-ring flex-shrink-0 rounded-full border px-5 py-2 text-sm font-medium transition-colors",
              active === cat
                ? "border-blue bg-blue/10 text-blue"
                : "border-line text-white/60 hover:border-white/30 hover:text-white"
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <p className="py-16 text-center text-white/50">
          No events in this category right now — check back soon.
        </p>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((event, i) => (
            <Reveal key={event.slug} delay={(i % 3) * 0.08}>
              <EventCard event={event} />
            </Reveal>
          ))}
        </div>
      )}
    </div>
  );
}
