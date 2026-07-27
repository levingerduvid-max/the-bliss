import { AlertCircle } from "lucide-react";
import { TextField, TextAreaField, SelectField } from "@/components/admin/FormFields";
import { ImageUploader } from "@/components/admin/ImageUploader";
import { SubmitButton } from "@/components/admin/SubmitButton";
import { categories } from "@/data/categories";
import type { CompetitionRow } from "@/lib/supabase/types";

const statusOptions = [
  { value: "upcoming", label: "Upcoming" },
  { value: "open", label: "Registration Open" },
  { value: "past", label: "Past / Completed" },
];

export function CompetitionForm({
  competition,
  action,
  error,
}: {
  competition?: CompetitionRow;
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
        <TextField label="Title" name="title" required defaultValue={competition?.title} />
        <TextField
          label="Slug"
          name="slug"
          required
          defaultValue={competition?.slug}
          placeholder="bliss-classic-3v3"
        />
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <SelectField
          label="Category"
          name="category"
          required
          defaultValue={competition?.category ?? categories[0]}
          options={categories.map((c) => ({ value: c, label: c }))}
        />
        <SelectField
          label="Status"
          name="status"
          required
          defaultValue={competition?.status ?? "upcoming"}
          options={statusOptions}
        />
      </div>

      <TextAreaField
        label="Description"
        name="description"
        required
        defaultValue={competition?.description}
      />

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
        <TextField
          label="Date (leave blank for Coming Soon)"
          name="competition_date"
          type="date"
          defaultValue={competition?.competition_date ?? ""}
        />
        <TextField label="Location" name="location" required defaultValue={competition?.location} />
        <TextField
          label="Prize"
          name="prize"
          defaultValue={competition?.prize ?? ""}
          placeholder="$1,500 cash + sponsor gear"
        />
      </div>

      <ImageUploader
        name="image_url"
        bucket="event-flyers"
        label="Competition Image"
        defaultValue={competition?.image_url}
      />

      <SubmitButton>{competition ? "Save Changes" : "Create Competition"}</SubmitButton>
    </form>
  );
}
