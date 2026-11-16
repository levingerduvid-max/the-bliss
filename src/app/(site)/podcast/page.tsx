import type { Metadata } from "next";
import { Youtube } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/Section";
import { Reveal } from "@/components/Reveal";
import { Button } from "@/components/Button";
import { PodcastLibrary } from "@/components/PodcastLibrary";
import { getAllEpisodes } from "@/lib/podcast";
import { YOUTUBE_CHANNEL_URL } from "@/lib/youtube";

export const metadata: Metadata = {
  title: "The Bliss Podcast",
  description:
    "The Bliss Podcast: real conversations about creativity, competition, community, and mental health from The Bliss.",
};

export const revalidate = 0;

export default async function PodcastPage({
  searchParams,
}: {
  searchParams: Promise<{ play?: string }>;
}) {
  const { play } = await searchParams;
  const episodes = await getAllEpisodes();

  return (
    <>
      <PageHero
        eyebrow="The Bliss Podcast"
        title="Conversations From The Bliss"
        description="Athletes, artists, musicians, and mentors talk creativity, competition, and mental health — recorded right here in Echo Studio."
      >
        <div className="mt-8 flex flex-wrap gap-4">
          <Button href="#player">Watch Latest Episode</Button>
          <Button href={YOUTUBE_CHANNEL_URL} variant="outline">
            <Youtube size={18} /> Subscribe on YouTube
          </Button>
        </div>
      </PageHero>

      <Section>
        <PodcastLibrary episodes={episodes} initialSlug={play} channelUrl={YOUTUBE_CHANNEL_URL} />
      </Section>

      <Section className="bg-charcoal">
        <Reveal className="grain-card mx-auto max-w-2xl rounded-2xl border border-line p-10 text-center">
          <Youtube className="mx-auto text-orange" size={32} />
          <h2 className="font-display mt-4 text-2xl text-white">Never Miss an Episode</h2>
          <p className="mt-3 text-white/60">
            New episodes show up here automatically as soon as they&apos;re posted to our YouTube
            channel. Subscribe there to get notified.
          </p>
          <div className="mt-6 flex justify-center">
            <Button href={YOUTUBE_CHANNEL_URL}>Subscribe on YouTube</Button>
          </div>
        </Reveal>
      </Section>
    </>
  );
}
