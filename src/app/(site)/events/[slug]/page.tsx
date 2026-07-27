import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CalendarDays, Clock, MapPin, Users } from "lucide-react";
import { Section } from "@/components/Section";
import { Reveal } from "@/components/Reveal";
import { Button } from "@/components/Button";
import { CategoryBadge } from "@/components/CategoryBadge";
import { EventCard } from "@/components/EventCard";
import { SaveEventButton } from "@/components/SaveEventButton";
import { ShareButtons } from "@/components/ShareButtons";
import { EventRegisterForm } from "@/components/EventRegisterForm";
import { createClient } from "@/lib/supabase/server";
import { mapEvent } from "@/lib/mappers";
import { formatDate } from "@/lib/utils";
import type { EventRow } from "@/lib/supabase/types";

export const revalidate = 0;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const supabase = await createClient();
  const { data: row } = await supabase.from("events").select("*").eq("slug", slug).single();
  if (!row) return {};
  const event = mapEvent(row as EventRow);
  return { title: event.title, description: event.description };
}

export default async function EventDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const supabase = await createClient();

  const { data: row } = await supabase.from("events").select("*").eq("slug", slug).single();
  if (!row) notFound();

  const event = mapEvent(row as EventRow);

  const { data: relatedRows } = await supabase
    .from("events")
    .select("*")
    .eq("category", event.category)
    .neq("slug", event.slug)
    .limit(3);
  const related = ((relatedRows as EventRow[] | null) ?? []).map(mapEvent);

  const isPast = event.date ? new Date(`${event.date}T00:00:00`) < new Date() : false;
  const hasExternalRegistration = Boolean(event.registrationUrl);

  return (
    <>
      <section className="relative overflow-hidden border-b border-line pt-24 sm:pt-28">
        <div className="relative aspect-[16/9] w-full sm:aspect-[21/9]">
          <Image src={event.image} alt={event.title} fill priority className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/50 to-ink/10" />
        </div>

        <div className="relative mx-auto -mt-24 max-w-5xl px-6 pb-16 lg:px-8">
          <Reveal>
            <div className="flex flex-wrap items-center gap-3">
              <CategoryBadge category={event.category} />
              {event.soldOut && (
                <span className="rounded-full bg-ink/80 px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">
                  Sold Out
                </span>
              )}
            </div>
            <h1 className="font-display mt-5 max-w-3xl text-4xl uppercase leading-[1.05] text-white sm:text-5xl">
              {event.title}
            </h1>
            <p className="mt-5 max-w-2xl text-lg text-white/70">{event.description}</p>
          </Reveal>
        </div>
      </section>

      <Section>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_360px]">
          <Reveal direction="right">
            <h2 className="font-display text-2xl text-white">Details</h2>
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="grain-card flex items-start gap-3 rounded-xl border border-line p-5">
                <CalendarDays className="mt-0.5 text-blue" size={20} />
                <div>
                  <p className="text-sm font-semibold text-white">{formatDate(event.date)}</p>
                  <p className="text-xs text-white/50">Date</p>
                </div>
              </div>
              <div className="grain-card flex items-start gap-3 rounded-xl border border-line p-5">
                <Clock className="mt-0.5 text-blue" size={20} />
                <div>
                  <p className="text-sm font-semibold text-white">{event.time}</p>
                  <p className="text-xs text-white/50">Time</p>
                </div>
              </div>
              <div className="grain-card flex items-start gap-3 rounded-xl border border-line p-5">
                <MapPin className="mt-0.5 text-blue" size={20} />
                <div>
                  <p className="text-sm font-semibold text-white">{event.location}</p>
                  <p className="text-xs text-white/50">Location</p>
                </div>
              </div>
              <div className="grain-card flex items-start gap-3 rounded-xl border border-line p-5">
                <Users className="mt-0.5 text-blue" size={20} />
                <div>
                  <p className="text-sm font-semibold text-white">
                    {event.soldOut ? "Sold out" : `${event.spotsLeft} of ${event.spotsTotal} spots left`}
                  </p>
                  <p className="text-xs text-white/50">Availability</p>
                </div>
              </div>
            </div>

            {isPast && (
              <div className="mt-12">
                <h2 className="font-display text-2xl text-white">Event Gallery</h2>
                {event.gallery && event.gallery.length > 0 ? (
                  <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
                    {event.gallery.map((img, i) => (
                      <div key={i} className="relative aspect-square overflow-hidden rounded-xl">
                        <Image src={img} alt={`${event.title} gallery photo ${i + 1}`} fill className="object-cover" />
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="mt-2 text-sm text-white/50">
                    Photos from this event will be posted here soon.
                  </p>
                )}
              </div>
            )}
          </Reveal>

          <Reveal direction="left">
            <div className="grain-card sticky top-28 rounded-2xl border border-line p-6">
              <p className="text-sm text-white/50">Price</p>
              <p className="font-display text-3xl text-white">{event.price ?? "Free"}</p>

              {event.soldOut ? (
                <Button variant="outline" className="mt-6 w-full cursor-not-allowed opacity-60">
                  Sold Out
                </Button>
              ) : hasExternalRegistration ? (
                <Button href={event.registrationUrl} className="mt-6 w-full">
                  Register Now
                </Button>
              ) : (
                <div className="mt-6">
                  <EventRegisterForm
                    eventId={event.id!}
                    eventSlug={event.slug}
                    spotsLeft={event.spotsLeft}
                  />
                </div>
              )}

              <div className="mt-4 flex items-center justify-between">
                <SaveEventButton title={event.title} />
                <ShareButtons label={event.title} />
              </div>
            </div>
          </Reveal>
        </div>
      </Section>

      {related.length > 0 && (
        <Section eyebrow="Related" title="More Like This" className="bg-charcoal">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((e, i) => (
              <Reveal key={e.slug} delay={i * 0.08}>
                <EventCard event={e} />
              </Reveal>
            ))}
          </div>
        </Section>
      )}

      <Section className="text-center">
        <Reveal>
          <Link href="/events" className="text-sm font-semibold text-blue hover:underline">
            ← Back to all events
          </Link>
        </Reveal>
      </Section>
    </>
  );
}
