import { OwnerGuard } from "@/components/admin/OwnerGuard";
import { TextField, TextAreaField } from "@/components/admin/FormFields";
import { ImageUploader } from "@/components/admin/ImageUploader";
import { SubmitButton } from "@/components/admin/SubmitButton";
import { DeleteButton } from "@/components/admin/DeleteButton";
import { createClient } from "@/lib/supabase/server";
import { createTestimonial, updateTestimonial, deleteTestimonial } from "./actions";
import type { TestimonialRow } from "@/lib/supabase/types";

export const dynamic = "force-dynamic";

async function TestimonialsContent() {
  const supabase = await createClient();
  const { data: testimonials } = await supabase
    .from("testimonials")
    .select("*")
    .order("display_order", { ascending: true });

  return (
    <div>
      <h1 className="font-display text-3xl text-white">Testimonials</h1>
      <p className="mt-2 text-white/50">Shown on the homepage.</p>

      <form action={createTestimonial} className="grain-card mt-8 max-w-2xl space-y-5 rounded-2xl border border-line p-7">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <TextField label="Name" name="name" required />
          <TextField label="Role" name="role" placeholder="Open Gym Regular" />
        </div>
        <TextAreaField label="Quote" name="quote" required />
        <ImageUploader name="avatar_url" bucket="avatars" label="Avatar" />
        <TextField label="Display Order" name="display_order" type="number" defaultValue={0} />
        <SubmitButton>Add Testimonial</SubmitButton>
      </form>

      <div className="mt-10 space-y-4">
        {(testimonials as TestimonialRow[] | null)?.map((t) => (
          <details key={t.id} className="grain-card rounded-2xl border border-line p-6">
            <summary className="flex cursor-pointer items-center justify-between text-white">
              <span>
                <span className="font-medium">{t.name}</span>{" "}
                <span className="text-sm text-white/40">— {t.role}</span>
              </span>
            </summary>
            <form action={updateTestimonial.bind(null, t.id)} className="mt-5 space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <TextField label="Name" name="name" required defaultValue={t.name} />
                <TextField label="Role" name="role" defaultValue={t.role ?? ""} />
              </div>
              <TextAreaField label="Quote" name="quote" required defaultValue={t.quote} />
              <ImageUploader name="avatar_url" bucket="avatars" label="Avatar" defaultValue={t.avatar_url} />
              <TextField label="Display Order" name="display_order" type="number" defaultValue={t.display_order} />
              <div className="flex items-center gap-3">
                <SubmitButton>Save Changes</SubmitButton>
                <DeleteButton action={deleteTestimonial.bind(null, t.id)} label="Delete" />
              </div>
            </form>
          </details>
        ))}
        {(!testimonials || testimonials.length === 0) && (
          <p className="text-white/40">No testimonials yet.</p>
        )}
      </div>
    </div>
  );
}

export default function AdminTestimonialsPage() {
  return (
    <OwnerGuard>
      <TestimonialsContent />
    </OwnerGuard>
  );
}
