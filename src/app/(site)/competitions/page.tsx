import type { Metadata } from "next";
import Image from "next/image";
import { Trophy, Medal, Calendar } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/Section";
import { Reveal } from "@/components/Reveal";
import { Button } from "@/components/Button";
import { CompetitionRegisterForm } from "@/components/CompetitionRegisterForm";
import { createClient } from "@/lib/supabase/server";
import { mapCompetition } from "@/lib/mappers";
import { formatDate, cn } from "@/lib/utils";
import type { CompetitionRow, PastWinner } from "@/lib/supabase/types";

export const metadata: Metadata = {
  title: "Competitions",
  description:
    "Current competitions, past winners, upcoming tournaments, and prize information at The Bliss.",
};

export const revalidate = 0;

const statusLabel = {
  open: "Registration Open",
  upcoming: "Coming Soon",
  past: "Completed",
};

const statusColor = {
  open: "border-lime/40 bg-lime/10 text-lime",
  upcoming: "border-blue/40 bg-blue/10 text-blue",
  past: "border-line bg-white/5 text-white/50",
};

export default async function CompetitionsPage() {
  const supabase = await createClient();

  const [{ data: competitionRows }, { data: winnerRows }] = await Promise.all([
    supabase.from("competitions").select("*").order("competition_date", { ascending: true }),
    supabase.from("past_winners").select("*").order("created_at", { ascending: false }),
  ]);

  const competitions = ((competitionRows as CompetitionRow[] | null) ?? []).map(mapCompetition);
  const pastWinners = (winnerRows as PastWinner[] | null) ?? [];

  const open = competitions.filter((c) => c.status === "open" || c.status === "upcoming");
  const past = competitions.filter((c) => c.status === "past");

  return (
    <>
      <PageHero
        eyebrow="Compete"
        title="Tournaments & Titles"
        description="Cash prizes, bragging rights, and a stage for the best talent in Albuquerque — across basketball, music, art, and more."
      >
        <div className="mt-8">
          <Button href="/contact">Register a Team or Act</Button>
        </div>
      </PageHero>

      <Section eyebrow="Compete Now" title="Current & Upcoming Competitions">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {open.map((comp, i) => (
            <Reveal key={comp.slug} delay={i * 0.1}>
              <div className="grain-card flex flex-col overflow-hidden rounded-2xl border border-line sm:flex-row">
                <div className="relative aspect-video w-full sm:aspect-square sm:w-56 sm:flex-shrink-0">
                  <Image src={comp.image} alt={comp.title} fill className="object-cover" />
                </div>
                <div className="flex flex-1 flex-col gap-3 p-6">
                  <span
                    className={cn(
                      "inline-flex w-fit items-center rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-wider",
                      statusColor[comp.status]
                    )}
                  >
                    {statusLabel[comp.status]}
                  </span>
                  <h3 className="font-display text-xl text-white">{comp.title}</h3>
                  <p className="text-sm text-white/60">{comp.description}</p>
                  <div className="mt-auto space-y-2 pt-3 text-sm text-white/70">
                    <div className="flex items-center gap-2">
                      <Calendar size={15} className="text-blue" /> {formatDate(comp.date)}
                    </div>
                    <div className="flex items-center gap-2">
                      <Trophy size={15} className="text-blue" /> {comp.prize}
                    </div>
                  </div>
                  {comp.status === "open" ? (
                    <CompetitionRegisterForm competitionId={comp.id!} />
                  ) : (
                    <Button variant="outline" className="mt-4 w-fit cursor-not-allowed opacity-60">
                      Coming Soon
                    </Button>
                  )}
                </div>
              </div>
            </Reveal>
          ))}
          {open.length === 0 && (
            <p className="col-span-full text-center text-white/40">
              No open competitions right now — check back soon.
            </p>
          )}
        </div>
      </Section>

      <Section eyebrow="Hall of Fame" title="Past Winners" className="bg-charcoal">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
          {pastWinners.map((w, i) => (
            <Reveal key={w.id} delay={i * 0.08}>
              <div className="grain-card h-full rounded-2xl border border-line p-7">
                <Medal className="text-orange" size={26} />
                <p className="mt-4 text-xs font-semibold uppercase tracking-widest text-white/40">
                  {w.event_label}
                </p>
                <h3 className="mt-2 font-display text-xl text-white">{w.winner}</h3>
                {w.detail && <p className="mt-2 text-sm text-white/60">{w.detail}</p>}
              </div>
            </Reveal>
          ))}
          {pastWinners.length === 0 && (
            <p className="col-span-full text-center text-white/40">No past winners added yet.</p>
          )}
        </div>
      </Section>

      {past.length > 0 && (
        <Section eyebrow="Archive" title="Past Competitions">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {past.map((comp, i) => (
              <Reveal key={comp.slug} delay={i * 0.08}>
                <div className="grain-card overflow-hidden rounded-2xl border border-line">
                  <div className="relative aspect-square w-full grayscale">
                    <Image src={comp.image} alt={comp.title} fill className="object-cover" />
                    <div className="absolute inset-0 bg-ink/40" />
                  </div>
                  <div className="p-5">
                    <h3 className="font-display text-base text-white">{comp.title}</h3>
                    <p className="mt-1 text-xs text-white/50">{formatDate(comp.date)}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </Section>
      )}

      <Section eyebrow="Coming Soon" title="Live Leaderboard" className="bg-charcoal">
        <Reveal className="grain-card mx-auto max-w-2xl rounded-2xl border border-line p-10 text-center">
          <Trophy className="mx-auto text-purple" size={32} />
          <p className="mt-4 text-white/60">
            A real-time leaderboard tracking standings across all our competitions is in the
            works. Check back soon to see where you rank.
          </p>
        </Reveal>
      </Section>
    </>
  );
}
