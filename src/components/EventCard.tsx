import Image from "next/image";
import Link from "next/link";
import { CalendarDays, MapPin, Users } from "lucide-react";
import type { EventItem } from "@/data/events";
import { CategoryBadge } from "@/components/CategoryBadge";
import { formatDate } from "@/lib/utils";

export function EventCard({ event }: { event: EventItem }) {
  const lowSpots = !event.soldOut && event.spotsLeft <= event.spotsTotal * 0.2;

  return (
    <Link
      href={`/events/${event.slug}`}
      className="focus-ring group grain-card relative flex flex-col overflow-hidden rounded-2xl border border-line transition-transform duration-300 hover:-translate-y-1"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden">
        <Image
          src={event.image}
          alt={event.title}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/10 to-transparent" />
        <div className="absolute left-4 top-4">
          <CategoryBadge category={event.category} />
        </div>
        {event.soldOut && (
          <div className="absolute right-4 top-4 rounded-full bg-ink/80 px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">
            Sold Out
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-3 p-5">
        <h3 className="font-display text-xl leading-snug text-white">{event.title}</h3>
        <p className="line-clamp-2 text-sm text-white/60">{event.description}</p>

        <div className="mt-auto space-y-2 pt-3 text-sm text-white/70">
          <div className="flex items-center gap-2">
            <CalendarDays size={15} className="text-blue" />
            {event.date ? (
              <>
                {formatDate(event.date)} &middot; {event.time}
              </>
            ) : (
              <span className="font-semibold text-purple">Coming Soon</span>
            )}
          </div>
          <div className="flex items-center gap-2">
            <MapPin size={15} className="text-blue" />
            {event.location}
          </div>
          {!event.soldOut && (
            <div className="flex items-center gap-2">
              <Users size={15} className="text-blue" />
              <span className={lowSpots ? "text-orange" : ""}>
                {event.spotsLeft} spots left
              </span>
            </div>
          )}
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-line pt-4">
          <span className="text-sm font-semibold text-white">
            {event.price ?? "Free"}
          </span>
          <span className="text-sm font-semibold text-blue group-hover:underline">
            {event.soldOut ? "View details" : "Register →"}
          </span>
        </div>
      </div>
    </Link>
  );
}
