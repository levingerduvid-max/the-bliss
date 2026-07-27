import Link from "next/link";
import { ArrowLeft, Download, Phone } from "lucide-react";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { DeleteButton } from "@/components/admin/DeleteButton";
import { cn } from "@/lib/utils";
import { deleteEventRegistration, setEventRegistrationPaid } from "../../actions";
import type { EventRegistration, EventRow } from "@/lib/supabase/types";

export const dynamic = "force-dynamic";

export default async function EventRegistrationsPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ filter?: string }>;
}) {
  const { id } = await params;
  const { filter } = await searchParams;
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
  const isPaidEvent = Boolean(eventRow.price);

  const allRegistrations = (registrations as EventRegistration[] | null) ?? [];
  const showUnpaidOnly = isPaidEvent && filter === "unpaid";
  const visibleRegistrations = showUnpaidOnly
    ? allRegistrations.filter((r) => !r.paid)
    : allRegistrations;
  const unpaidCount = allRegistrations.filter((r) => !r.paid).length;

  return (
    <div>
      <Link
        href="/admin/events"
        className="focus-ring mb-6 inline-flex items-center gap-1.5 text-sm text-white/50 hover:text-white"
      >
        <ArrowLeft size={15} /> Back to Events
      </Link>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl text-white">{eventRow.title}</h1>
          <p className="mt-2 text-white/50">
            {eventRow.registrations_count} of {eventRow.spots_total} spots filled
            {isPaidEvent && unpaidCount > 0 && (
              <span className="ml-2 text-orange">· {unpaidCount} unpaid</span>
            )}
          </p>
        </div>
        <a
          href={`/admin/events/${id}/registrations/export`}
          className="focus-ring flex items-center gap-2 rounded-full border border-line px-5 py-2.5 text-sm font-semibold text-white hover:border-blue hover:text-blue"
        >
          <Download size={16} /> Export CSV
        </a>
      </div>

      {isPaidEvent && (
        <div className="mt-6 flex gap-2">
          <Link
            href={`/admin/events/${id}/registrations`}
            className={cn(
              "rounded-full border px-4 py-1.5 text-sm font-medium",
              !showUnpaidOnly
                ? "border-blue bg-blue/10 text-blue"
                : "border-line text-white/60 hover:text-white"
            )}
          >
            All ({allRegistrations.length})
          </Link>
          <Link
            href={`/admin/events/${id}/registrations?filter=unpaid`}
            className={cn(
              "rounded-full border px-4 py-1.5 text-sm font-medium",
              showUnpaidOnly
                ? "border-orange bg-orange/10 text-orange"
                : "border-line text-white/60 hover:text-white"
            )}
          >
            Unpaid ({unpaidCount})
          </Link>
        </div>
      )}

      <div className="mt-6 overflow-x-auto rounded-2xl border border-line">
        <table className="w-full text-left text-sm">
          <thead className="bg-charcoal text-xs uppercase tracking-wider text-white/40">
            <tr>
              <th className="px-5 py-3 font-medium">Name</th>
              <th className="px-5 py-3 font-medium">Email</th>
              <th className="px-5 py-3 font-medium">Phone</th>
              <th className="px-5 py-3 font-medium">Party Size</th>
              <th className="px-5 py-3 font-medium">Notes</th>
              {isPaidEvent && <th className="px-5 py-3 font-medium">Payment</th>}
              <th className="px-5 py-3 font-medium">Signed Up</th>
              <th className="px-5 py-3 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {visibleRegistrations.map((reg) => (
              <tr key={reg.id}>
                <td className="px-5 py-4 font-medium text-white">{reg.name}</td>
                <td className="px-5 py-4 text-white/60">{reg.email}</td>
                <td className="px-5 py-4 text-white/60">
                  {reg.phone ? (
                    <a
                      href={`tel:${reg.phone}`}
                      className="flex items-center gap-1.5 hover:text-blue"
                    >
                      <Phone size={13} /> {reg.phone}
                    </a>
                  ) : (
                    "—"
                  )}
                </td>
                <td className="px-5 py-4 text-white/60">{reg.party_size}</td>
                <td className="px-5 py-4 text-white/60">{reg.notes ?? "—"}</td>
                {isPaidEvent && (
                  <td className="px-5 py-4">
                    <form action={setEventRegistrationPaid.bind(null, id, reg.id, !reg.paid)}>
                      <button
                        type="submit"
                        className={cn(
                          "focus-ring rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-wider",
                          reg.paid
                            ? "border-lime/40 bg-lime/10 text-lime"
                            : "border-orange/40 bg-orange/10 text-orange"
                        )}
                      >
                        {reg.paid ? "Paid" : "Unpaid"}
                      </button>
                    </form>
                  </td>
                )}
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
            {visibleRegistrations.length === 0 && (
              <tr>
                <td colSpan={isPaidEvent ? 8 : 7} className="px-5 py-10 text-center text-white/40">
                  {showUnpaidOnly ? "Everyone's paid up." : "No signups yet."}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
