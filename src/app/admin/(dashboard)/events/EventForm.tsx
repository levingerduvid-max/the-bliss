import { AlertCircle } from "lucide-react";
import { TextField, TextAreaField, SelectField, CheckboxField } from "@/components/admin/FormFields";
import { ImageUploader } from "@/components/admin/ImageUploader";
import { SubmitButton } from "@/components/admin/SubmitButton";
import { categories } from "@/data/categories";
import type { EventRow } from "@/lib/supabase/types";

export function EventForm({
  event,
  action,
  error,
}: {
  event?: EventRow;
  action: (formData: FormData) => Promise<void>;
  error?: string;
}) {
  return (
    <form action={action} className="grain-card space-y-6 rounded-2xl border border-line p-7">
      {error && (
        <div className="flex items-start gap-2 rounded-lg border border-orange/40 bg-orange/10 p-3 text-sm text-orange">
          <AlertCircle size={16} className="mt-0.5 flex-shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <TextField label="Title" name="title" required defaultValue={event?.title} />
        <TextField
          label="Slug"
          name="slug"
          required
          defaultValue={event?.slug}
          placeholder="midnight-hoops-tournament"
        />
      </div>

      <SelectField
        label="Category"
        name="category"
        required
        defaultValue={event?.category ?? categories[0]}
        options={categories.map((c) => ({ value: c, label: c }))}
      />

      <TextAreaField
        label="Description"
        name="description"
        required
        defaultValue={event?.description}
      />

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
        <TextField
          label="Date"
          name="event_date"
          type="date"
          required
          defaultValue={event?.event_date}
        />
        <TextField
          label="Time"
          name="event_time"
          required
          defaultValue={event?.event_time}
          placeholder="9:00 PM – 1:00 AM"
        />
        <TextField label="Location" name="location" required defaultValue={event?.location} />
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
        <TextField
          label="Price (blank = free)"
          name="price"
          defaultValue={event?.price ?? ""}
          placeholder="$20 / team member"
        />
        <TextField
          label="Total Spots"
          name="spots_total"
          type="number"
          min={0}
          required
          defaultValue={event?.spots_total ?? 0}
        />
        <TextField
          label="External Registration URL (optional)"
          name="registration_url"
          type="url"
          defaultValue={event?.registration_url ?? ""}
          placeholder="Leave blank to use the built-in sign-up form"
        />
      </div>

      <ImageUploader
        name="image_url"
        bucket="event-flyers"
        label="Event Flyer"
        defaultValue={event?.image_url}
      />

      <TextAreaField
        label="Post-event gallery photo URLs (one per line, optional)"
        name="gallery"
        rows={3}
        defaultValue={event?.gallery?.join("\n")}
      />

      <div className="flex items-center gap-8">
        <CheckboxField label="Feature on homepage" name="featured" defaultChecked={event?.featured} />
        <CheckboxField label="Mark as sold out" name="sold_out" defaultChecked={event?.sold_out} />
      </div>

      <SubmitButton>{event ? "Save Changes" : "Create Event"}</SubmitButton>
    </form>
  );
}
