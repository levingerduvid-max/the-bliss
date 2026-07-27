"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export async function createGalleryItem(formData: FormData) {
  const supabase = await createClient();

  const category = String(formData.get("category") ?? "");
  const image_url = String(formData.get("image_url") ?? "").trim();
  const caption = String(formData.get("caption") ?? "").trim();

  if (image_url) {
    await supabase.from("gallery_items").insert({ category, image_url, caption });
  }

  revalidatePath("/admin/gallery");
  revalidatePath("/gallery");
  revalidatePath("/");
  redirect("/admin/gallery");
}

export async function updateGalleryItem(id: string, formData: FormData) {
  const supabase = await createClient();

  const category = String(formData.get("category") ?? "");
  const image_url = String(formData.get("image_url") ?? "").trim();
  const caption = String(formData.get("caption") ?? "").trim();

  await supabase.from("gallery_items").update({ category, image_url, caption }).eq("id", id);

  revalidatePath("/admin/gallery");
  revalidatePath("/gallery");
  revalidatePath("/");
  redirect("/admin/gallery");
}

export async function deleteGalleryItem(id: string) {
  const supabase = await createClient();
  await supabase.from("gallery_items").delete().eq("id", id);
  revalidatePath("/admin/gallery");
  revalidatePath("/gallery");
  revalidatePath("/");
}
