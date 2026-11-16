"use client";

import { useRef, useState } from "react";
import { Youtube } from "lucide-react";
import type { Episode } from "@/data/podcast";
import { PodcastCard } from "@/components/PodcastCard";
import { Reveal } from "@/components/Reveal";
import { ShareButtons } from "@/components/ShareButtons";
import { formatDate } from "@/lib/utils";

export function PodcastLibrary({
  episodes,
  initialSlug,
  channelUrl,
}: {
  episodes: Episode[];
  initialSlug?: string;
  channelUrl: string;
}) {
  const firstPlayable = episodes.find((e) => e.videoId);
  const requested = episodes.find((e) => e.slug === initialSlug && e.videoId);

  const [activeSlug, setActiveSlug] = useState<string | undefined>(
    (requested ?? firstPlayable)?.slug
  );
  // Only autoplay once the visitor has actually picked an episode.
  const [autoplay, setAutoplay] = useState(false);
  const playerRef = useRef<HTMLDivElement>(null);

  const active = episodes.find((e) => e.slug === activeSlug);

  function play(slug: string) {
    setActiveSlug(slug);
    setAutoplay(true);
    playerRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  if (episodes.length === 0) {
    return (
      <p className="py-10 text-center text-white/40">
        No episodes yet — the first one is on its way.
      </p>
    );
  }

  return (
    <div>
      <div ref={playerRef} id="player" className="scroll-mt-28">
        {active?.videoId && (
          <div className="grain-card overflow-hidden rounded-2xl border border-line">
            <div className="aspect-video w-full bg-black">
              <iframe
                key={active.videoId}
                src={`https://www.youtube-nocookie.com/embed/${active.videoId}?rel=0${autoplay ? "&autoplay=1" : ""}`}
                title={active.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className="h-full w-full"
              />
            </div>
            <div className="flex flex-col gap-3 p-6 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-purple">
                  {[active.number ? `Episode ${active.number}` : null, formatDate(active.date)]
                    .filter(Boolean)
                    .join(" · ")}
                </p>
                <h2 className="font-display mt-2 text-2xl text-white">{active.title}</h2>
                <p className="mt-2 max-w-2xl whitespace-pre-line text-sm text-white/60">
                  {active.description}
                </p>
              </div>
              <div className="flex flex-shrink-0 items-center gap-4">
                <ShareButtons label={active.title} />
                <a
                  href={active.videoUrl ?? channelUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="focus-ring flex items-center gap-1.5 text-xs font-medium text-white/50 transition-colors hover:text-white"
                >
                  <Youtube size={14} /> YouTube
                </a>
              </div>
            </div>
          </div>
        )}
      </div>

      <h3 className="font-display mt-14 text-2xl text-white">All Episodes</h3>
      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
        {episodes.map((ep, i) => (
          <Reveal key={ep.slug} delay={(i % 4) * 0.06}>
            <PodcastCard
              episode={ep}
              active={ep.slug === activeSlug}
              onSelect={ep.videoId ? () => play(ep.slug) : undefined}
            />
          </Reveal>
        ))}
      </div>
    </div>
  );
}
