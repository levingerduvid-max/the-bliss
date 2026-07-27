import Image from "next/image";
import { Hero } from "@/components/Hero";
import { Section } from "@/components/Section";
import { Reveal } from "@/components/Reveal";
import { Button } from "@/components/Button";
import { EventCard } from "@/components/EventCard";
import { ServiceCard } from "@/components/ServiceCard";
import { PodcastCard } from "@/components/PodcastCard";
import { TestimonialCard } from "@/components/TestimonialCard";
import { StatCounter } from "@/components/StatCounter";
import { NewsletterForm } from "@/components/NewsletterForm";
import { createClient } from "@/lib/supabase/server";
import { mapEvent, mapService, mapEpisode, mapGalleryItem, mapTestimonial } from "@/lib/mappers";
import { communityStats } from "@/data/stats";
import type {
  EventRow,
  ServiceRow,
  PodcastEpisodeRow,
  GalleryItemRow,
  TestimonialRow,
} from "@/lib/supabase/types";

export const revalidate = 0;

export default async function HomePage() {
  const supabase = await createClient();

  const [
    { data: featuredEventRows },
    { data: serviceRows },
    { data: episodeRows },
    { data: testimonialRows },
    { data: galleryRows },
  ] = await Promise.all([
    supabase
      .from("events")
      .select("*")
      .eq("featured", true)
      .order("event_date", { ascending: true }),
    supabase.from("services").select("*").order("display_order", { ascending: true }).limit(3),
    supabase.from("podcast_episodes").select("*").order("number", { ascending: false }).limit(2),
    supabase.from("testimonials").select("*").order("display_order", { ascending: true }),
    supabase.from("gallery_items").select("*").order("created_at", { ascending: false }).limit(6),
  ]);

  const featuredEvents = ((featuredEventRows as EventRow[] | null) ?? []).map(mapEvent);
  const featuredServices = ((serviceRows as ServiceRow[] | null) ?? []).map(mapService);
  const recentEpisodes = ((episodeRows as PodcastEpisodeRow[] | null) ?? []).map(mapEpisode);
  const testimonials = ((testimonialRows as TestimonialRow[] | null) ?? []).map(mapTestimonial);
  const previewGallery = ((galleryRows as GalleryItemRow[] | null) ?? []).map(mapGalleryItem);

  return (
    <>
      <Hero />

      <Section
        eyebrow="What's Happening"
        title="Upcoming Events"
        description="From late-night hoops to open mic nights, there's always something going on at The Bliss."
      >
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featuredEvents.map((event, i) => (
            <Reveal key={event.slug} delay={i * 0.1}>
              <EventCard event={event} />
            </Reveal>
          ))}
          {featuredEvents.length === 0 && (
            <p className="col-span-full text-center text-white/40">
              No featured events right now — check back soon.
            </p>
          )}
        </div>
        <Reveal className="mt-12 flex justify-center">
          <Button href="/events" variant="outline">
            View All Events
          </Button>
        </Reveal>
      </Section>

      <Section
        eyebrow="Featured Classes & Spaces"
        title="Everything Under One Roof"
        description="Six ways to move, create, and grow — all in the same building."
        className="bg-charcoal"
      >
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featuredServices.map((service, i) => (
            <Reveal key={service.slug} delay={i * 0.1}>
              <ServiceCard service={service} />
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-12 flex justify-center">
          <Button href="/services" variant="outline">
            Explore All Services
          </Button>
        </Reveal>
      </Section>

      <Section className="border-y border-line">
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
          {communityStats.map((stat, i) => (
            <Reveal key={stat.label} delay={i * 0.08}>
              <StatCounter value={stat.value} suffix={stat.suffix} label={stat.label} />
            </Reveal>
          ))}
        </div>
      </Section>

      <Section
        eyebrow="The Bliss Podcast"
        title="Recent Episodes"
        description="Real conversations about creativity, competition, and community."
        className="bg-charcoal"
      >
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {recentEpisodes.map((ep, i) => (
            <Reveal key={ep.slug} delay={i * 0.1}>
              <PodcastCard episode={ep} />
            </Reveal>
          ))}
          {recentEpisodes.length === 0 && (
            <p className="col-span-full text-center text-white/40">
              No episodes published yet.
            </p>
          )}
        </div>
        <Reveal className="mt-12 flex justify-center">
          <Button href="/podcast" variant="outline">
            Listen to More Episodes
          </Button>
        </Reveal>
      </Section>

      <Section eyebrow="From the Community" title="Real Stories, Real Impact">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.08}>
              <TestimonialCard testimonial={t} />
            </Reveal>
          ))}
          {testimonials.length === 0 && (
            <p className="col-span-full text-center text-white/40">No testimonials yet.</p>
          )}
        </div>
      </Section>

      <Section
        eyebrow="Gallery"
        title="Moments From The Bliss"
        className="bg-charcoal"
        containerClassName="!max-w-none px-0 lg:px-0"
      >
        <div className="grid grid-cols-2 gap-1 px-1 sm:grid-cols-3 lg:grid-cols-6 lg:px-0">
          {previewGallery.map((item, i) => (
            <Reveal key={item.id} delay={i * 0.05} className="relative aspect-square overflow-hidden">
              <Image
                src={item.image}
                alt={item.caption}
                fill
                sizes="(max-width: 768px) 50vw, 16vw"
                className="object-cover transition-transform duration-500 hover:scale-110"
              />
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-12 flex justify-center">
          <Button href="/gallery" variant="outline">
            View Full Gallery
          </Button>
        </Reveal>
      </Section>

      <Section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-hero-glow" />
        <Reveal className="relative mx-auto flex max-w-2xl flex-col items-center gap-6 text-center">
          <h2 className="font-display text-3xl uppercase text-white sm:text-4xl">
            Get The Latest Drops
          </h2>
          <p className="text-white/60">
            New events, class schedules, podcast episodes, and community news — straight to your
            inbox.
          </p>
          <div className="w-full max-w-md">
            <NewsletterForm />
          </div>
        </Reveal>
      </Section>

      <Section className="border-t border-line bg-charcoal py-14">
        <Reveal className="flex flex-col items-center gap-6 text-center">
          <p className="text-sm uppercase tracking-widest text-white/40">
            Follow the movement
          </p>
          <div className="flex gap-4">
            <Button href="/contact" variant="ghost">
              Partner With Us
            </Button>
            <Button href="/contact#volunteer" variant="ghost">
              Volunteer
            </Button>
          </div>
        </Reveal>
      </Section>
    </>
  );
}
