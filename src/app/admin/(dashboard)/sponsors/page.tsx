import { OwnerGuard } from "@/components/admin/OwnerGuard";
import { TextField } from "@/components/admin/FormFields";
import { ImageUploader } from "@/components/admin/ImageUploader";
import { SubmitButton } from "@/components/admin/SubmitButton";
import { DeleteButton } from "@/components/admin/DeleteButton";
import { createClient } from "@/lib/supabase/server";
import { createSponsor, updateSponsor, deleteSponsor } from "./actions";
import type { SponsorRow } from "@/lib/supabase/types";

export const dynamic = "force-dynamic";

async function SponsorsContent() {
  const supabase = await createClient();
  const { data: sponsors } = await supabase
    .from("sponsors")
    .select("*")
    .order("display_order", { ascending: true });

  return (
    <div>
      <h1 className="font-display text-3xl text-white">Sponsors</h1>
      <p className="mt-2 text-white/50">Shown in the site footer.</p>

      <form action={createSponsor} className="grain-card mt-8 max-w-2xl space-y-5 rounded-2xl border border-line p-7">
        <TextField label="Name" name="name" required placeholder="Duke City Coffee" />
        <TextField label="Website URL" name="website_url" type="url" placeholder="https://..." />
        <ImageUploader name="logo_url" bucket="avatars" label="Logo (optional)" />
        <TextField label="Display Order" name="display_order" type="number" defaultValue={0} />
        <SubmitButton>Add Sponsor</SubmitButton>
      </form>

      <div className="mt-10 space-y-4">
        {(sponsors as SponsorRow[] | null)?.map((s) => (
          <details key={s.id} className="grain-card rounded-2xl border border-line p-6">
            <summary className="flex cursor-pointer items-center justify-between text-white">
              <span className="font-medium">{s.name}</span>
            </summary>
            <form action={updateSponsor.bind(null, s.id)} className="mt-5 space-y-5">
              <TextField label="Name" name="name" required defaultValue={s.name} />
              <TextField label="Website URL" name="website_url" type="url" defaultValue={s.website_url ?? ""} />
              <ImageUploader name="logo_url" bucket="avatars" label="Logo" defaultValue={s.logo_url} />
              <TextField label="Display Order" name="display_order" type="number" defaultValue={s.display_order} />
              <div className="flex items-center gap-3">
                <SubmitButton>Save Changes</SubmitButton>
                <DeleteButton action={deleteSponsor.bind(null, s.id)} label="Delete" />
              </div>
            </form>
          </details>
        ))}
        {(!sponsors || sponsors.length === 0) && <p className="text-white/40">No sponsors added yet.</p>}
      </div>
    </div>
  );
}

export default function AdminSponsorsPage() {
  return (
    <OwnerGuard>
      <SponsorsContent />
    </OwnerGuard>
  );
}
