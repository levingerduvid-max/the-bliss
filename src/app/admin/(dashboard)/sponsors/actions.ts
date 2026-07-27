"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

function fieldsFromForm(formData: FormData) {
  return {
    name: String(formData.get("name") ?? "").trim(),
    logo_url: String(formData.get("logo_url") ?? "").trim() || null,
    website_url: String(formData.get("website_url") ?? "").trim() || null,
    display_order: Number(formData.get("display_order") ?? 0),
  };
}

export async function createSponsor(formData: FormData) {
  const supabase = await createClient();
  await supabase.from("sponsors").insert(fieldsFromForm(formData));
  revalidatePath("/admin/sponsors");
  revalidatePath("/");
}

export async function updateSponsor(id: string, formData: FormData) {
  const supabase = await createClient();
  await supabase.from("sponsors").update(fieldsFromForm(formData)).eq("id", id);
  revalidatePath("/admin/sponsors");
  revalidatePath("/");
}

export async function deleteSponsor(id: string) {
  const supabase = await createClient();
  await supabase.from("sponsors").delete().eq("id", id);
  revalidatePath("/admin/sponsors");
  revalidatePath("/");
}
