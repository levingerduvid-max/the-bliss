import { AlertCircle } from "lucide-react";
import { OwnerGuard } from "@/components/admin/OwnerGuard";
import { TextField, SelectField } from "@/components/admin/FormFields";
import { SubmitButton } from "@/components/admin/SubmitButton";
import { DeleteButton } from "@/components/admin/DeleteButton";
import { RoleSelect } from "@/components/admin/RoleSelect";
import { createClient } from "@/lib/supabase/server";
import { getCurrentProfile } from "@/lib/supabase/auth";
import { inviteAdmin, updateRole, removeAdmin } from "./actions";
import type { Profile } from "@/lib/supabase/types";

export const dynamic = "force-dynamic";

const roleOptions = [
  { value: "editor", label: "Editor" },
  { value: "owner", label: "Owner" },
];

async function TeamContent({ error }: { error?: string }) {
  const supabase = await createClient();
  const me = await getCurrentProfile();
  const { data: profiles } = await supabase
    .from("profiles")
    .select("*")
    .order("created_at", { ascending: true });

  return (
    <div>
      <h1 className="font-display text-3xl text-white">Admin Team</h1>
      <p className="mt-2 text-white/50">
        Invite staff to manage events, competitions, podcast, and gallery content.
      </p>

      {error && (
        <div className="mt-6 flex max-w-2xl items-start gap-2 rounded-lg border border-orange/40 bg-orange/10 p-3 text-sm text-orange">
          <AlertCircle size={16} className="mt-0.5 flex-shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <form action={inviteAdmin} className="grain-card mt-8 max-w-2xl space-y-5 rounded-2xl border border-line p-7">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <TextField label="Email" name="email" type="email" required />
          <TextField label="Full Name" name="full_name" />
        </div>
        <SelectField label="Role" name="role" defaultValue="editor" options={roleOptions} />
        <SubmitButton>Send Invite</SubmitButton>
        <p className="text-xs text-white/40">
          They&apos;ll get an email with a link to set their password and log in.
        </p>
      </form>

      <div className="mt-10 overflow-x-auto rounded-2xl border border-line">
        <table className="w-full text-left text-sm">
          <thead className="bg-charcoal text-xs uppercase tracking-wider text-white/40">
            <tr>
              <th className="px-5 py-3 font-medium">Name</th>
              <th className="px-5 py-3 font-medium">Email</th>
              <th className="px-5 py-3 font-medium">Role</th>
              <th className="px-5 py-3 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {(profiles as Profile[] | null)?.map((p) => {
              const isSelf = p.id === me?.id;
              return (
                <tr key={p.id}>
                  <td className="px-5 py-4 font-medium text-white">
                    {p.full_name ?? "—"} {isSelf && <span className="text-xs text-white/40">(you)</span>}
                  </td>
                  <td className="px-5 py-4 text-white/60">{p.email}</td>
                  <td className="px-5 py-4">
                    {isSelf ? (
                      <span className="text-white/60 capitalize">{p.role}</span>
                    ) : (
                      <RoleSelect action={updateRole.bind(null, p.id)} defaultRole={p.role} />
                    )}
                  </td>
                  <td className="px-5 py-4 text-right">
                    {!isSelf && (
                      <DeleteButton
                        action={removeAdmin.bind(null, p.id)}
                        label="Remove"
                        confirmText={`Remove ${p.email}'s admin access? This deletes their login entirely.`}
                      />
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default async function AdminTeamPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;

  return (
    <OwnerGuard>
      <TeamContent error={error} />
    </OwnerGuard>
  );
}
