import Link from "next/link";
import { Plus, Users, Pencil } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { formatDate } from "@/lib/utils";
import { DeleteButton } from "@/components/admin/DeleteButton";
import { deleteEvent } from "./actions";
import type { EventRow } from "@/lib/supabase/types";

export const dynamic = "force-dynamic";

export default async function AdminEventsPage() {
  const supabase = await createClient();
  const { data: events } = await supabase
    .from("events")
    .select("*")
    .order("event_date", { ascending: true });

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-3xl text-white">Events</h1>
          <p className="mt-2 text-white/50">Create, edit, and manage event listings.</p>
        </div>
        <Link
          href="/admin/events/new"
          className="focus-ring flex items-center gap-2 rounded-full bg-gradient-to-r from-blue to-purple px-5 py-2.5 text-sm font-semibold text-ink"
        >
          <Plus size={16} /> New Event
        </Link>
      </div>

      <div className="mt-8 overflow-x-auto rounded-2xl border border-line">
        <table className="w-full text-left text-sm">
          <thead className="bg-charcoal text-xs uppercase tracking-wider text-white/40">
            <tr>
              <th className="px-5 py-3 font-medium">Title</th>
              <th className="px-5 py-3 font-medium">Category</th>
              <th className="px-5 py-3 font-medium">Date</th>
              <th className="px-5 py-3 font-medium">Spots</th>
              <th className="px-5 py-3 font-medium">Status</th>
              <th className="px-5 py-3 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {(events as EventRow[] | null)?.map((event) => (
              <tr key={event.id}>
                <td className="px-5 py-4 font-medium text-white">
                  {event.title}
                  {event.featured && (
                    <span className="ml-2 rounded-full bg-lime/10 px-2 py-0.5 text-xs text-lime">
                      Featured
                    </span>
                  )}
                </td>
                <td className="px-5 py-4 text-white/60">{event.category}</td>
                <td className="px-5 py-4 text-white/60">{formatDate(event.event_date)}</td>
                <td className="px-5 py-4 text-white/60">
                  {event.registrations_count} / {event.spots_total}
                </td>
                <td className="px-5 py-4">
                  {event.sold_out ? (
                    <span className="text-orange">Sold Out</span>
                  ) : (
                    <span className="text-lime">Open</span>
                  )}
                </td>
                <td className="px-5 py-4">
                  <div className="flex items-center justify-end gap-1">
                    <Link
                      href={`/admin/events/${event.id}/registrations`}
                      className="focus-ring flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-sm text-white/50 hover:bg-white/5 hover:text-white"
                    >
                      <Users size={15} /> Signups
                    </Link>
                    <Link
                      href={`/admin/events/${event.id}`}
                      className="focus-ring flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-sm text-white/50 hover:bg-white/5 hover:text-white"
                    >
                      <Pencil size={15} /> Edit
                    </Link>
                    <DeleteButton action={deleteEvent.bind(null, event.id)} label="Delete" />
                  </div>
                </td>
              </tr>
            ))}
            {(!events || events.length === 0) && (
              <tr>
                <td colSpan={6} className="px-5 py-10 text-center text-white/40">
                  No events yet. Create your first one.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
