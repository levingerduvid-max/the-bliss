import { AlertCircle } from "lucide-react";
import { TextField, TextAreaField, SelectField } from "@/components/admin/FormFields";
import { ImageUploader } from "@/components/admin/ImageUploader";
import { SubmitButton } from "@/components/admin/SubmitButton";
import type { ServiceRow } from "@/lib/supabase/types";

const colorOptions = [
  { value: "blue", label: "Electric Blue" },
  { value: "purple", label: "Neon Purple" },
  { value: "orange", label: "Orange" },
  { value: "lime", label: "Lime Green" },
];

export function ServiceForm({
  service,
  action,
  error,
}: {
  service?: ServiceRow;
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
        <TextField label="Name" name="name" required defaultValue={service?.name} />
        <TextField label="Slug" name="slug" required defaultValue={service?.slug} placeholder="music-studio" />
      </div>

      <TextField label="Tagline" name="tagline" defaultValue={service?.tagline ?? ""} />

      <TextAreaField label="Description" name="description" required defaultValue={service?.description} />

      <TextAreaField
        label="Offerings (one per line)"
        name="offerings"
        rows={5}
        defaultValue={service?.offerings?.join("\n")}
        placeholder={"Recording\nMixing\nProduction"}
      />

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
        <SelectField
          label="Accent Color"
          name="color"
          defaultValue={service?.color ?? "blue"}
          options={colorOptions}
        />
        <TextField
          label="Icon (lucide-react name)"
          name="icon_name"
          defaultValue={service?.icon_name ?? "Sparkles"}
          placeholder="Mic2"
        />
        <TextField
          label="Display Order"
          name="display_order"
          type="number"
          defaultValue={service?.display_order ?? 0}
        />
      </div>

      <TextField
        label="CTA Button Label"
        name="cta_label"
        defaultValue={service?.cta_label ?? "Learn More"}
      />

      <ImageUploader name="image_url" bucket="event-flyers" label="Image" defaultValue={service?.image_url} />

      <SubmitButton>{service ? "Save Changes" : "Create Service"}</SubmitButton>
    </form>
  );
}
