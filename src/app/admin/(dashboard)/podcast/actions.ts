"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

function episodeFieldsFromForm(formData: FormData) {
  return {
    slug: String(formData.get("slug") ?? "").trim(),
    number: Number(formData.get("number") ?? 0),
    title: String(formData.get("title") ?? "").trim(),
    description: String(formData.get("description") ?? ""),
    episode_date: String(formData.get("episode_date") ?? ""),
    duration: String(formData.get("duration") ?? "").trim() || null,
    thumbnail_url: String(formData.get("thumbnail_url") ?? "").trim() || null,
    video_url: String(formData.get("video_url") ?? "").trim() || null,
  };
}

export async function createEpisode(formData: FormData) {
  const supabase = await createClient();
  const fields = episodeFieldsFromForm(formData);

  const { error } = await supabase.from("podcast_episodes").insert(fields);
  if (error) {
    redirect(`/admin/podcast/new?error=${encodeURIComponent(error.message)}`);
  }

  revalidatePath("/admin/podcast");
  revalidatePath("/podcast");
  revalidatePath("/");
  redirect("/admin/podcast");
}

export async function updateEpisode(id: string, formData: FormData) {
  const supabase = await createClient();
  const fields = episodeFieldsFromForm(formData);

  const { error } = await supabase.from("podcast_episodes").update(fields).eq("id", id);
  if (error) {
    redirect(`/admin/podcast/${id}?error=${encodeURIComponent(error.message)}`);
  }

  revalidatePath("/admin/podcast");
  revalidatePath("/podcast");
  revalidatePath("/");
  redirect("/admin/podcast");
}

export async function deleteEpisode(id: string) {
  const supabase = await createClient();
  await supabase.from("podcast_episodes").delete().eq("id", id);
  revalidatePath("/admin/podcast");
  revalidatePath("/podcast");
  revalidatePath("/");
}
