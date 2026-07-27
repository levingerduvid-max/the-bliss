"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { Upload, Loader2, X } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

export function ImageUploader({
  name,
  bucket,
  label,
  defaultValue,
}: {
  name: string;
  bucket: "event-flyers" | "gallery" | "podcast-thumbnails" | "avatars";
  label: string;
  defaultValue?: string | null;
}) {
  const [url, setUrl] = useState(defaultValue ?? "");
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  async function handleFile(file: File) {
    setUploading(true);
    setError(null);
    try {
      const supabase = createClient();
      const ext = file.name.split(".").pop();
      const path = `${crypto.randomUUID()}.${ext}`;

      const { error: uploadError } = await supabase.storage.from(bucket).upload(path, file, {
        cacheControl: "3600",
        upsert: false,
      });

      if (uploadError) throw uploadError;

      const {
        data: { publicUrl },
      } = supabase.storage.from(bucket).getPublicUrl(path);

      setUrl(publicUrl);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed");
    } finally {
      setUploading(false);
    }
  }

  return (
    <div>
      <label className="mb-2 block text-sm font-medium text-white/70">{label}</label>
      <input type="hidden" name={name} value={url} readOnly />

      <div className="flex items-start gap-4">
        <div className="relative flex h-28 w-28 flex-shrink-0 items-center justify-center overflow-hidden rounded-xl border border-line bg-white/[0.03]">
          {url ? (
            <>
              <Image src={url} alt="" fill className="object-cover" />
              <button
                type="button"
                onClick={() => setUrl("")}
                aria-label="Remove image"
                className="focus-ring absolute right-1 top-1 flex h-6 w-6 items-center justify-center rounded-full bg-ink/80 text-white hover:bg-orange"
              >
                <X size={13} />
              </button>
            </>
          ) : uploading ? (
            <Loader2 className="animate-spin text-white/40" size={22} />
          ) : (
            <Upload className="text-white/30" size={22} />
          )}
        </div>

        <div className="flex-1">
          <input
            ref={inputRef}
            type="file"
            accept="image/*"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) handleFile(file);
            }}
            className="focus-ring block w-full text-sm text-white/60 file:mr-4 file:rounded-full file:border-0 file:bg-white/10 file:px-4 file:py-2 file:text-sm file:font-medium file:text-white hover:file:bg-white/20"
          />
          <p className="mt-2 text-xs text-white/40">PNG, JPG, or WEBP. Uploads immediately.</p>
          {error && <p className="mt-2 text-xs text-orange">{error}</p>}
        </div>
      </div>
    </div>
  );
}
