import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/Section";
import { EventsBrowser } from "@/components/EventsBrowser";
import { createClient } from "@/lib/supabase/server";
import { mapEvent } from "@/lib/mappers";
import type { EventRow } from "@/lib/supabase/types";

export const metadata: Metadata = {
  title: "Events",
  description:
    "Browse and register for upcoming basketball, music, art, dance, fitness, and community events at The Bliss.",
};

export const revalidate = 0;

export default async function EventsPage() {
  const supabase = await createClient();
  const { data: rows } = await supabase
    .from("events")
    .select("*")
    .order("event_date", { ascending: true });

  const events = ((rows as EventRow[] | null) ?? []).map(mapEvent);

  return (
    <>
      <PageHero
        eyebrow="Event Calendar"
        title="Find Your Next Event"
        description="Browse by category, register in a couple clicks, and never miss what's happening at The Bliss."
      />
      <Section>
        <EventsBrowser events={events} />
      </Section>
    </>
  );
}
