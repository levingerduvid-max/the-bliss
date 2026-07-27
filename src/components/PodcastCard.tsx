import Image from "next/image";
import { Play } from "lucide-react";
import type { Episode } from "@/data/podcast";
import { formatDate } from "@/lib/utils";
import { ShareButtons } from "@/components/ShareButtons";

export function PodcastCard({ episode }: { episode: Episode }) {
  return (
    <div className="grain-card group flex flex-col overflow-hidden rounded-2xl border border-line transition-transform duration-300 hover:-translate-y-1 sm:flex-row">
      <div className="relative aspect-video w-full overflow-hidden sm:aspect-square sm:w-64 sm:flex-shrink-0">
        <Image
          src={episode.thumbnail}
          alt={episode.title}
          fill
          sizes="(max-width: 768px) 100vw, 256px"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 flex items-center justify-center bg-ink/30">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white/90 text-ink shadow-glow">
            <Play size={22} fill="currentColor" />
          </div>
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-3 p-6">
        <p className="text-xs font-semibold uppercase tracking-widest text-purple">
          Episode {episode.number} &middot; {formatDate(episode.date)} &middot; {episode.duration}
        </p>
        <h3 className="font-display text-xl text-white">{episode.title}</h3>
        <p className="text-sm text-white/60">{episode.description}</p>
        <div className="mt-auto flex items-center justify-between pt-4">
          <span className="text-sm font-semibold text-blue">Listen now →</span>
          <ShareButtons label={episode.title} />
        </div>
      </div>
    </div>
  );
}
