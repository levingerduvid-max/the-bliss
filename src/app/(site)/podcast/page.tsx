import type { Metadata } from "next";
import { Youtube } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/Section";
import { Reveal } from "@/components/Reveal";
import { Button } from "@/components/Button";
import { PodcastCard } from "@/components/PodcastCard";
import { createClient } from "@/lib/supabase/server";
import { mapEpisode } from "@/lib/mappers";
import type { PodcastEpisodeRow } from "@/lib/supabase/types";

export const metadata: Metadata = {
  title: "The Bliss Podcast",
  description:
    "The Bliss Podcast: real conversations about creativity, competition, community, and mental health from The Bliss.",
};

export const revalidate = 0;

export default async function PodcastPage() {
  const supabase = await createClient();
  const { data: rows } = await supabase
    .from("podcast_episodes")
    .select("*")
    .order("number", { ascending: false });

  const episodes = ((rows as PodcastEpisodeRow[] | null) ?? []).map(mapEpisode);

  return (
    <>
      <PageHero
        eyebrow="The Bliss Podcast"
        title="Conversations From The Bliss"
        description="Athletes, artists, musicians, and mentors talk creativity, competition, and mental health — recorded right here in Echo Studio."
      >
        <div className="mt-8 flex flex-wrap gap-4">
          <Button href="#episodes">Browse Episodes</Button>
          <Button href="https://youtube.com" variant="outline">
            <Youtube size={18} /> Watch on YouTube
          </Button>
        </div>
      </PageHero>

      <Section id="episodes" eyebrow="Episode Library" title="All Episodes">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {episodes.map((ep, i) => (
            <Reveal key={ep.slug} delay={i * 0.08}>
              <PodcastCard episode={ep} />
            </Reveal>
          ))}
          {episodes.length === 0 && (
            <p className="col-span-full text-center text-white/40">
              No episodes published yet.
            </p>
          )}
        </div>
      </Section>

      <Section className="bg-charcoal">
        <Reveal className="grain-card mx-auto max-w-2xl rounded-2xl border border-line p-10 text-center">
          <Youtube className="mx-auto text-orange" size={32} />
          <h2 className="font-display mt-4 text-2xl text-white">Coming Soon: Auto-Sync</h2>
          <p className="mt-3 text-white/60">
            We&apos;re connecting The Bliss Podcast directly to our official YouTube channel — every
            new episode will appear here automatically, no manual uploads required.
          </p>
        </Reveal>
      </Section>
    </>
  );
}
