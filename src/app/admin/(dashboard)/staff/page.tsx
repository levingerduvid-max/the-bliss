import { OwnerGuard } from "@/components/admin/OwnerGuard";
import { TextField, TextAreaField } from "@/components/admin/FormFields";
import { ImageUploader } from "@/components/admin/ImageUploader";
import { SubmitButton } from "@/components/admin/SubmitButton";
import { DeleteButton } from "@/components/admin/DeleteButton";
import { createClient } from "@/lib/supabase/server";
import { createStaff, updateStaff, deleteStaff } from "./actions";
import type { StaffRow } from "@/lib/supabase/types";

export const dynamic = "force-dynamic";

async function StaffContent() {
  const supabase = await createClient();
  const { data: staff } = await supabase
    .from("staff")
    .select("*")
    .order("display_order", { ascending: true });

  return (
    <div>
      <h1 className="font-display text-3xl text-white">Staff</h1>
      <p className="mt-2 text-white/50">Coaches, mentors, and team bios.</p>

      <form action={createStaff} className="grain-card mt-8 max-w-2xl space-y-5 rounded-2xl border border-line p-7">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <TextField label="Name" name="name" required />
          <TextField label="Role" name="role" placeholder="Head Basketball Coach" />
        </div>
        <TextAreaField label="Bio" name="bio" />
        <ImageUploader name="photo_url" bucket="avatars" label="Photo" />
        <TextField label="Display Order" name="display_order" type="number" defaultValue={0} />
        <SubmitButton>Add Staff Member</SubmitButton>
      </form>

      <div className="mt-10 space-y-4">
        {(staff as StaffRow[] | null)?.map((s) => (
          <details key={s.id} className="grain-card rounded-2xl border border-line p-6">
            <summary className="flex cursor-pointer items-center justify-between text-white">
              <span>
                <span className="font-medium">{s.name}</span>{" "}
                <span className="text-sm text-white/40">— {s.role}</span>
              </span>
            </summary>
            <form action={updateStaff.bind(null, s.id)} className="mt-5 space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <TextField label="Name" name="name" required defaultValue={s.name} />
                <TextField label="Role" name="role" defaultValue={s.role ?? ""} />
              </div>
              <TextAreaField label="Bio" name="bio" defaultValue={s.bio ?? ""} />
              <ImageUploader name="photo_url" bucket="avatars" label="Photo" defaultValue={s.photo_url} />
              <TextField label="Display Order" name="display_order" type="number" defaultValue={s.display_order} />
              <div className="flex items-center gap-3">
                <SubmitButton>Save Changes</SubmitButton>
                <DeleteButton action={deleteStaff.bind(null, s.id)} label="Delete" />
              </div>
            </form>
          </details>
        ))}
        {(!staff || staff.length === 0) && <p className="text-white/40">No staff added yet.</p>}
      </div>
    </div>
  );
}

export default function AdminStaffPage() {
  return (
    <OwnerGuard>
      <StaffContent />
    </OwnerGuard>
  );
}
