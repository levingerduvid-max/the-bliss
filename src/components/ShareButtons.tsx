"use client";

import { Share2 } from "lucide-react";

export function ShareButtons({ label }: { label: string }) {
  async function handleShare() {
    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({ title: label, url: window.location.href });
      } catch {
        // user cancelled share, ignore
      }
    }
  }

  return (
    <button
      onClick={handleShare}
      aria-label={`Share ${label}`}
      className="focus-ring flex items-center gap-1.5 text-xs font-medium text-white/50 transition-colors hover:text-white"
    >
      <Share2 size={14} /> Share
    </button>
  );
}
