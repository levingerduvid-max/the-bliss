"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import type { GalleryItem } from "@/data/gallery";
import { Reveal } from "@/components/Reveal";
import { cn } from "@/lib/utils";

const filters = ["All", "Events", "Basketball", "Music", "Art", "Dance", "Community"] as const;

export function GalleryBrowser({ items }: { items: GalleryItem[] }) {
  const [active, setActive] = useState<(typeof filters)[number]>("All");

  const filtered = useMemo(() => {
    if (active === "All") return items;
    return items.filter((i) => i.category === active);
  }, [items, active]);

  return (
    <div>
      <div className="scrollbar-none mb-12 flex gap-3 overflow-x-auto pb-2">
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => setActive(f)}
            className={cn(
              "focus-ring flex-shrink-0 rounded-full border px-5 py-2 text-sm font-medium transition-colors",
              active === f
                ? "border-blue bg-blue/10 text-blue"
                : "border-line text-white/60 hover:border-white/30 hover:text-white"
            )}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="columns-2 gap-3 sm:columns-3 lg:columns-4 [&>*]:mb-3">
        {filtered.map((item, i) => (
          <Reveal key={item.id} delay={(i % 6) * 0.05} className="break-inside-avoid">
            <div className="group relative overflow-hidden rounded-xl border border-line">
              <Image
                src={item.image}
                alt={item.caption}
                width={600}
                height={600}
                className="h-auto w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 flex items-end bg-gradient-to-t from-ink/80 via-transparent to-transparent p-4 opacity-0 transition-opacity group-hover:opacity-100">
                <p className="text-sm text-white">{item.caption}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
