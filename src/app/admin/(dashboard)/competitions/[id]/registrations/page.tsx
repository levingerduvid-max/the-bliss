import Link from "next/link";
import { ArrowLeft, ShieldAlert, Download } from "lucide-react";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { getCurrentProfile } from "@/lib/supabase/auth";
import { DeleteButton } from "@/components/admin/DeleteButton";
import { deleteCompetitionRegistration } from "../../actions";
import type { CompetitionRegistration, CompetitionRow } from "@/lib/supabase/types";

export const dynamic = "force-dynamic";

export default async function CompetitionRegistrationsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const profile = await getCurrentProfile();

  if (profile?.role !== "owner") {
    return (
      <div className="grain-card mx-auto mt-16 max-w-md rounded-2xl border border-line p-8 text-center">
        <ShieldAlert className="mx-auto text-orange" size={28} />
        <h1 className="font-display mt-4 text-xl text-white">Owner Access Only</h1>
        <p className="mt-2 text-sm text-white/50">
          Only the Owner account can view competition signups.
        </p>
        <Link href="/admin/competitions" className="mt-6 inline-block text-sm text-blue hover:underline">
          ← Back to Competitions
        </Link>
      </div>
    );
  }

  const supabase = await createClient();
  const [{ data: competition }, { data: registrations }] = await Promise.all([
    supabase.from("competitions").select("*").eq("id", id).single(),
    supabase
      .from("competition_registrations")
      .select("*")
      .eq("competition_id", id)
      .order("created_at", { ascending: false }),
  ]);

  if (!competition) notFound();
  const comp = competition as CompetitionRow;

  return (
    <div>
      <Link
        href="/admin/competitions"
        className="focus-ring mb-6 inline-flex items-center gap-1.5 text-sm text-white/50 hover:text-white"
      >
        <ArrowLeft size={15} /> Back to Competitions
      </Link>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-3xl text-white">{comp.title}</h1>
          <p className="mt-2 text-white/50">{comp.registrations_count} teams / participants signed up</p>
        </div>
        <a
          href={`/admin/competitions/${id}/registrations/export`}
          className="focus-ring flex items-center gap-2 rounded-full border border-line px-5 py-2.5 text-sm font-semibold text-white hover:border-blue hover:text-blue"
        >
          <Download size={16} /> Export CSV
        </a>
      </div>

      <div className="mt-8 overflow-x-auto rounded-2xl border border-line">
        <table className="w-full text-left text-sm">
          <thead className="bg-charcoal text-xs uppercase tracking-wider text-white/40">
            <tr>
              <th className="px-5 py-3 font-medium">Team / Act</th>
              <th className="px-5 py-3 font-medium">Contact</th>
              <th className="px-5 py-3 font-medium">Email</th>
              <th className="px-5 py-3 font-medium">Phone</th>
              <th className="px-5 py-3 font-medium">Members</th>
              <th className="px-5 py-3 font-medium">Signed Up</th>
              <th className="px-5 py-3 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {(registrations as CompetitionRegistration[] | null)?.map((reg) => (
              <tr key={reg.id}>
                <td className="px-5 py-4 font-medium text-white">{reg.team_name ?? "—"}</td>
                <td className="px-5 py-4 text-white/60">{reg.contact_name}</td>
                <td className="px-5 py-4 text-white/60">{reg.email}</td>
                <td className="px-5 py-4 text-white/60">{reg.phone ?? "—"}</td>
                <td className="px-5 py-4 text-white/60">{reg.members ?? "—"}</td>
                <td className="px-5 py-4 text-white/60">
                  {new Date(reg.created_at).toLocaleString()}
                </td>
                <td className="px-5 py-4 text-right">
                  <DeleteButton
                    action={deleteCompetitionRegistration.bind(null, id, reg.id)}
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
