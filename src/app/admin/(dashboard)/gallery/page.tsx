import Image from "next/image";
import { Pencil } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { DeleteButton } from "@/components/admin/DeleteButton";
import { ImageUploader } from "@/components/admin/ImageUploader";
import { TextField, SelectField } from "@/components/admin/FormFields";
import { SubmitButton } from "@/components/admin/SubmitButton";
import { createGalleryItem, updateGalleryItem, deleteGalleryItem } from "./actions";
import type { GalleryItemRow } from "@/lib/supabase/types";

export const dynamic = "force-dynamic";

const galleryCategories = ["Events", "Basketball", "Music", "Art", "Dance", "Community"];

export default async function AdminGalleryPage() {
  const supabase = await createClient();
  const { data: items } = await supabase
    .from("gallery_items")
    .select("*")
    .order("created_at", { ascending: false });

  return (
    <div>
      <h1 className="font-display text-3xl text-white">Gallery</h1>
      <p className="mt-2 text-white/50">Upload photos and manage what&apos;s shown publicly.</p>

      <form
        action={createGalleryItem}
        className="grain-card mt-8 max-w-2xl space-y-5 rounded-2xl border border-line p-7"
      >
        <ImageUploader name="image_url" bucket="gallery" label="Photo" />
        <SelectField
          label="Category"
          name="category"
          defaultValue={galleryCategories[0]}
          options={galleryCategories.map((c) => ({ value: c, label: c }))}
        />
        <TextField label="Caption" name="caption" placeholder="Championship point at the Summer Hoops Invitational" />
        <SubmitButton>Add Photo</SubmitButton>
      </form>

      <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {(items as GalleryItemRow[] | null)?.map((item) => (
          <details key={item.id} className="group overflow-hidden rounded-xl border border-line">
            <summary className="relative block aspect-square w-full cursor-pointer list-none [&::-webkit-details-marker]:hidden">
              <Image src={item.image_url} alt={item.caption} fill className="object-cover" />
              <div className="absolute inset-0 flex flex-col justify-between bg-gradient-to-t from-ink/90 via-ink/10 to-transparent p-3 opacity-0 transition-opacity group-hover:opacity-100">
                <span className="self-start rounded-full bg-ink/70 px-2 py-1 text-xs text-white">
                  {item.category}
                </span>
                <div className="flex items-center justify-between gap-2">
                  <p className="line-clamp-2 text-xs text-white">{item.caption}</p>
                  <span className="flex flex-shrink-0 items-center gap-1 rounded-full bg-ink/70 px-2 py-1 text-xs text-white">
                    <Pencil size={12} /> Edit
                  </span>
                </div>
              </div>
            </summary>

            <form action={updateGalleryItem.bind(null, item.id)} className="space-y-4 p-4">
              <ImageUploader name="image_url" bucket="gallery" label="Photo" defaultValue={item.image_url} />
              <SelectField
                label="Category"
                name="category"
                defaultValue={item.category}
                options={galleryCategories.map((c) => ({ value: c, label: c }))}
              />
              <TextField label="Caption" name="caption" defaultValue={item.caption} />
              <div className="flex items-center gap-3">
                <SubmitButton>Save</SubmitButton>
                <DeleteButton action={deleteGalleryItem.bind(null, item.id)} label="Delete" />
              </div>
            </form>
          </details>
        ))}
        {(!items || items.length === 0) && (
          <p className="col-span-full py-10 text-center text-white/40">
            No photos yet. Add your first one above.
          </p>
        )}
      </div>
    </div>
  );
}
