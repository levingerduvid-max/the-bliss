import Link from "next/link";
import {
  CalendarDays,
  Trophy,
  Mic2,
  Images,
  Mail,
  Users2,
} from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { getCurrentProfile } from "@/lib/supabase/auth";

export const dynamic = "force-dynamic";

async function getCounts() {
  const supabase = await createClient();

  const [events, competitions, episodes, gallery, eventRegs] = await Promise.all([
    supabase.from("events").select("id", { count: "exact", head: true }),
    supabase.from("competitions").select("id", { count: "exact", head: true }),
    supabase.from("podcast_episodes").select("id", { count: "exact", head: true }),
    supabase.from("gallery_items").select("id", { count: "exact", head: true }),
    supabase.from("event_registrations").select("id", { count: "exact", head: true }),
  ]);

  return {
    events: events.count ?? 0,
    competitions: competitions.count ?? 0,
    episodes: episodes.count ?? 0,
    gallery: gallery.count ?? 0,
    eventRegs: eventRegs.count ?? 0,
  };
}

async function getOwnerCounts() {
  const supabase = await createClient();
  const [compRegs, subscribers] = await Promise.all([
    supabase.from("competition_registrations").select("id", { count: "exact", head: true }),
    supabase.from("newsletter_subscribers").select("id", { count: "exact", head: true }),
  ]);
  return {
    compRegs: compRegs.count ?? 0,
    subscribers: subscribers.count ?? 0,
  };
}

export default async function AdminDashboardPage() {
  const profile = await getCurrentProfile();
  const counts = await getCounts();
  const ownerCounts = profile?.role === "owner" ? await getOwnerCounts() : null;

  const cards = [
    { label: "Events", value: counts.events, href: "/admin/events", icon: CalendarDays },
    { label: "Competitions", value: counts.competitions, href: "/admin/competitions", icon: Trophy },
    { label: "Podcast Episodes", value: counts.episodes, href: "/admin/podcast", icon: Mic2 },
    { label: "Gallery Photos", value: counts.gallery, href: "/admin/gallery", icon: Images },
    { label: "Event Signups", value: counts.eventRegs, href: "/admin/events", icon: Users2 },
  ];

  if (ownerCounts) {
    cards.push(
      { label: "Competition Signups", value: ownerCounts.compRegs, href: "/admin/competitions", icon: Trophy },
      { label: "Newsletter Subscribers", value: ownerCounts.subscribers, href: "/admin/newsletter", icon: Mail }
    );
  }

  return (
    <div>
      <h1 className="font-display text-3xl text-white">
        Welcome back{profile?.full_name ? `, ${profile.full_name}` : ""}
      </h1>
      <p className="mt-2 text-white/50">Here&apos;s what&apos;s happening at The Bliss.</p>

      <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((card) => (
          <Link
            key={card.label}
            href={card.href}
            className="focus-ring grain-card rounded-2xl border border-line p-6 transition-transform hover:-translate-y-0.5"
          >
            <card.icon className="text-blue" size={22} />
            <p className="font-display mt-4 text-3xl text-white">{card.value}</p>
            <p className="mt-1 text-sm text-white/50">{card.label}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
