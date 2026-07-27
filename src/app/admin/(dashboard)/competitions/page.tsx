import Link from "next/link";
import { Plus, Users, Pencil } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { getCurrentProfile } from "@/lib/supabase/auth";
import { formatDate } from "@/lib/utils";
import { DeleteButton } from "@/components/admin/DeleteButton";
import { deleteCompetition, createPastWinner, deletePastWinner } from "./actions";
import { TextField, TextAreaField } from "@/components/admin/FormFields";
import { SubmitButton } from "@/components/admin/SubmitButton";
import type { CompetitionRow, PastWinner } from "@/lib/supabase/types";

export const dynamic = "force-dynamic";

const statusColor: Record<string, string> = {
  open: "text-lime",
  upcoming: "text-blue",
  past: "text-white/40",
};

export default async function AdminCompetitionsPage() {
  const supabase = await createClient();
  const profile = await getCurrentProfile();
  const isOwner = profile?.role === "owner";

  const [{ data: competitions }, { data: winners }] = await Promise.all([
    supabase.from("competitions").select("*").order("competition_date", { ascending: true }),
    supabase.from("past_winners").select("*").order("created_at", { ascending: false }),
  ]);

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-3xl text-white">Competitions</h1>
          <p className="mt-2 text-white/50">
            {isOwner
              ? "Manage tournaments and view team signups."
              : "Manage tournament listings. Only the Owner can view signups."}
          </p>
        </div>
        <Link
          href="/admin/competitions/new"
          className="focus-ring flex items-center gap-2 rounded-full bg-gradient-to-r from-blue to-purple px-5 py-2.5 text-sm font-semibold text-ink"
        >
          <Plus size={16} /> New Competition
        </Link>
      </div>

      <div className="mt-8 overflow-x-auto rounded-2xl border border-line">
        <table className="w-full text-left text-sm">
          <thead className="bg-charcoal text-xs uppercase tracking-wider text-white/40">
            <tr>
              <th className="px-5 py-3 font-medium">Title</th>
              <th className="px-5 py-3 font-medium">Category</th>
              <th className="px-5 py-3 font-medium">Date</th>
              <th className="px-5 py-3 font-medium">Status</th>
              <th className="px-5 py-3 font-medium">Signups</th>
              <th className="px-5 py-3 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {(competitions as CompetitionRow[] | null)?.map((comp) => (
              <tr key={comp.id}>
                <td className="px-5 py-4 font-medium text-white">{comp.title}</td>
                <td className="px-5 py-4 text-white/60">{comp.category}</td>
                <td className="px-5 py-4 text-white/60">{formatDate(comp.competition_date)}</td>
                <td className={`px-5 py-4 font-medium ${statusColor[comp.status]}`}>
                  {comp.status}
                </td>
                <td className="px-5 py-4 text-white/60">{comp.registrations_count}</td>
                <td className="px-5 py-4">
                  <div className="flex items-center justify-end gap-1">
                    {isOwner && (
                      <Link
                        href={`/admin/competitions/${comp.id}/registrations`}
                        className="focus-ring flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-sm text-white/50 hover:bg-white/5 hover:text-white"
                      >
                        <Users size={15} /> Signups
                      </Link>
                    )}
                    <Link
                      href={`/admin/competitions/${comp.id}`}
                      className="focus-ring flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-sm text-white/50 hover:bg-white/5 hover:text-white"
                    >
                      <Pencil size={15} /> Edit
                    </Link>
                    <DeleteButton action={deleteCompetition.bind(null, comp.id)} label="Delete" />
                  </div>
                </td>
              </tr>
            ))}
            {(!competitions || competitions.length === 0) && (
              <tr>
                <td colSpan={6} className="px-5 py-10 text-center text-white/40">
                  No competitions yet. Create your first one.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="mt-14">
        <h2 className="font-display text-2xl text-white">Past Winners</h2>
        <p className="mt-1 text-sm text-white/50">Shown in the Hall of Fame on the public site.</p>

        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <form action={createPastWinner} className="grain-card space-y-4 rounded-2xl border border-line p-6">
            <TextField label="Competition / Event" name="event_label" required placeholder="Summer Hoops Invitational 2026" />
            <TextField label="Winner" name="winner" required placeholder="Uptown Ballers" />
            <TextAreaField label="Detail" name="detail" rows={2} placeholder="Won on a buzzer-beater three..." />
            <SubmitButton>Add Winner</SubmitButton>
          </form>

          <div className="space-y-3">
            {(winners as PastWinner[] | null)?.map((w) => (
              <div key={w.id} className="grain-card flex items-start justify-between gap-4 rounded-xl border border-line p-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-white/40">
                    {w.event_label}
                  </p>
                  <p className="mt-1 font-medium text-white">{w.winner}</p>
                  {w.detail && <p className="mt-1 text-sm text-white/50">{w.detail}</p>}
                </div>
                <DeleteButton action={deletePastWinner.bind(null, w.id)} label="" confirmText="Remove this winner?" />
              </div>
            ))}
            {(!winners || winners.length === 0) && (
              <p className="text-sm text-white/40">No past winners added yet.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
