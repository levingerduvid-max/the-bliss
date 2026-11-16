import Image from "next/image";
import Link from "next/link";
import { Play } from "lucide-react";
import type { Episode } from "@/data/podcast";
import { formatDate, cn } from "@/lib/utils";
import { ShareButtons } from "@/components/ShareButtons";

type Props = {
  episode: Episode;
  /** Navigate somewhere when clicked (used on the home page). */
  href?: string;
  /** Handle the click in place (used by the podcast library's player). */
  onSelect?: () => void;
  active?: boolean;
};

export function PodcastCard({ episode, href, onSelect, active }: Props) {
  const meta = [
    episode.number ? `Episode ${episode.number}` : null,
    formatDate(episode.date),
    episode.duration || null,
  ]
    .filter(Boolean)
    .join(" · ");

  const thumb = (
    <>
      <Image
        src={episode.thumbnail}
        alt=""
        fill
        sizes="(max-width: 768px) 100vw, 256px"
        className="object-cover transition-transform duration-700 group-hover:scale-105"
      />
      <div className="absolute inset-0 flex items-center justify-center bg-ink/30">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white/90 text-ink shadow-glow">
          <Play size={22} fill="currentColor" />
        </div>
      </div>
    </>
  );

  const thumbClasses = "relative block aspect-video w-full overflow-hidden sm:aspect-square sm:w-64 sm:flex-shrink-0";
  const actionLabel = active ? "Now playing" : "Watch now →";

  return (
    <div
      className={cn(
        "grain-card group flex flex-col overflow-hidden rounded-2xl border transition-transform duration-300 hover:-translate-y-1 sm:flex-row",
        active ? "border-purple/60" : "border-line"
      )}
    >
      {href ? (
        <Link href={href} className={cn(thumbClasses, "focus-ring")} aria-label={`Watch ${episode.title}`}>
          {thumb}
        </Link>
      ) : onSelect ? (
        <button
          type="button"
          onClick={onSelect}
          className={cn(thumbClasses, "focus-ring")}
          aria-label={`Play ${episode.title}`}
        >
          {thumb}
        </button>
      ) : (
        <div className={thumbClasses}>{thumb}</div>
      )}

      <div className="flex flex-1 flex-col gap-3 p-6">
        <p className="text-xs font-semibold uppercase tracking-widest text-purple">{meta}</p>
        <h3 className="font-display text-xl text-white">{episode.title}</h3>
        <p className="line-clamp-3 text-sm text-white/60">{episode.description}</p>
        <div className="mt-auto flex items-center justify-between pt-4">
          {href ? (
            <Link href={href} className="focus-ring text-sm font-semibold text-blue hover:underline">
              {actionLabel}
            </Link>
          ) : onSelect ? (
            <button
              type="button"
              onClick={onSelect}
              className="focus-ring text-sm font-semibold text-blue hover:underline"
            >
              {actionLabel}
            </button>
          ) : (
            <span className="text-sm text-white/40">Coming soon</span>
          )}
          <ShareButtons label={episode.title} />
        </div>
      </div>
    </div>
  );
}
