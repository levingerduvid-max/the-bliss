import { AlertCircle } from "lucide-react";
import { TextField, TextAreaField } from "@/components/admin/FormFields";
import { ImageUploader } from "@/components/admin/ImageUploader";
import { SubmitButton } from "@/components/admin/SubmitButton";
import type { PodcastEpisodeRow } from "@/lib/supabase/types";

export function EpisodeForm({
  episode,
  action,
  error,
}: {
  episode?: PodcastEpisodeRow;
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
        <TextField label="Title" name="title" required defaultValue={episode?.title} />
        <TextField
          label="Slug"
          name="slug"
          required
          defaultValue={episode?.slug}
          placeholder="ep-13-episode-title"
        />
      </div>

      <TextAreaField
        label="Description"
        name="description"
        required
        defaultValue={episode?.description}
      />

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
        <TextField
          label="Episode Number"
          name="number"
          type="number"
          min={1}
          required
          defaultValue={episode?.number}
        />
        <TextField
          label="Date"
          name="episode_date"
          type="date"
          required
          defaultValue={episode?.episode_date}
        />
        <TextField label="Duration" name="duration" defaultValue={episode?.duration ?? ""} placeholder="48 min" />
      </div>

      <TextField
        label="Video / Embed URL (YouTube link, optional)"
        name="video_url"
        type="url"
        defaultValue={episode?.video_url ?? ""}
        placeholder="https://youtube.com/watch?v=..."
      />

      <ImageUploader
        name="thumbnail_url"
        bucket="podcast-thumbnails"
        label="Thumbnail"
        defaultValue={episode?.thumbnail_url}
      />

      <SubmitButton>{episode ? "Save Changes" : "Add Episode"}</SubmitButton>
    </form>
  );
}
