import Link from "next/link";
import { ArrowLeft, Download } from "lucide-react";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { DeleteButton } from "@/components/admin/DeleteButton";
import { deleteEventRegistration } from "../../actions";
import type { EventRegistration, EventRow } from "@/lib/supabase/types";

export const dynamic = "force-dynamic";

export default async function EventRegistrationsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = await createClient();

  const [{ data: event }, { data: registrations }] = await Promise.all([
    supabase.from("events").select("*").eq("id", id).single(),
    supabase
      .from("event_registrations")
      .select("*")
      .eq("event_id", id)
      .order("created_at", { ascending: false }),
  ]);

  if (!event) notFound();
  const eventRow = event as EventRow;

  return (
    <div>
      <Link
        href="/admin/events"
        className="focus-ring mb-6 inline-flex items-center gap-1.5 text-sm text-white/50 hover:text-white"
      >
        <ArrowLeft size={15} /> Back to Events
      </Link>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-3xl text-white">{eventRow.title}</h1>
          <p className="mt-2 text-white/50">
            {eventRow.registrations_count} of {eventRow.spots_total} spots filled
          </p>
        </div>
        <a
          href={`/admin/events/${id}/registrations/export`}
          className="focus-ring flex items-center gap-2 rounded-full border border-line px-5 py-2.5 text-sm font-semibold text-white hover:border-blue hover:text-blue"
        >
          <Download size={16} /> Export CSV
        </a>
      </div>

      <div className="mt-8 overflow-x-auto rounded-2xl border border-line">
        <table className="w-full text-left text-sm">
          <thead className="bg-charcoal text-xs uppercase tracking-wider text-white/40">
            <tr>
              <th className="px-5 py-3 font-medium">Name</th>
              <th className="px-5 py-3 font-medium">Email</th>
              <th className="px-5 py-3 font-medium">Phone</th>
              <th className="px-5 py-3 font-medium">Party Size</th>
              <th className="px-5 py-3 font-medium">Notes</th>
              <th className="px-5 py-3 font-medium">Signed Up</th>
              <th className="px-5 py-3 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {(registrations as EventRegistration[] | null)?.map((reg) => (
              <tr key={reg.id}>
                <td className="px-5 py-4 font-medium text-white">{reg.name}</td>
                <td className="px-5 py-4 text-white/60">{reg.email}</td>
                <td className="px-5 py-4 text-white/60">{reg.phone ?? "—"}</td>
                <td className="px-5 py-4 text-white/60">{reg.party_size}</td>
                <td className="px-5 py-4 text-white/60">{reg.notes ?? "—"}</td>
                <td className="px-5 py-4 text-white/60">
                  {new Date(reg.created_at).toLocaleString()}
                </td>
                <td className="px-5 py-4 text-right">
                  <DeleteButton
                    action={deleteEventRegistration.bind(null, id, reg.id)}
                    label="Remove"
                    confirmText="Remove this signup?"
                  />
                </td>
              </tr>
            ))}
            {(!registrations || registrations.length === 0) && (
              <tr>
                <td colSpan={7} className="px-5 py-10 text-center text-white/40">
                  No signups yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
