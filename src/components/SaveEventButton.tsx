"use client";

import { useState } from "react";
import { Bookmark } from "lucide-react";
import { cn } from "@/lib/utils";

export function SaveEventButton({ title }: { title: string }) {
  const [saved, setSaved] = useState(false);

  return (
    <button
      onClick={() => setSaved((v) => !v)}
      aria-pressed={saved}
      aria-label={saved ? `Remove ${title} from saved events` : `Save ${title}`}
      className={cn(
        "focus-ring flex items-center gap-2 rounded-full border px-5 py-3 text-sm font-medium transition-colors",
        saved ? "border-lime/50 bg-lime/10 text-lime" : "border-line text-white/70 hover:text-white"
      )}
    >
      <Bookmark size={16} fill={saved ? "currentColor" : "none"} />
      {saved ? "Saved" : "Save"}
    </button>
  );
}
