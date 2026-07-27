"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

function fieldsFromForm(formData: FormData) {
  return {
    name: String(formData.get("name") ?? "").trim(),
    role: String(formData.get("role") ?? "").trim() || null,
    bio: String(formData.get("bio") ?? "").trim() || null,
    photo_url: String(formData.get("photo_url") ?? "").trim() || null,
    display_order: Number(formData.get("display_order") ?? 0),
  };
}

export async function createStaff(formData: FormData) {
  const supabase = await createClient();
  await supabase.from("staff").insert(fieldsFromForm(formData));
  revalidatePath("/admin/staff");
  revalidatePath("/about");
}

export async function updateStaff(id: string, formData: FormData) {
  const supabase = await createClient();
  await supabase.from("staff").update(fieldsFromForm(formData)).eq("id", id);
  revalidatePath("/admin/staff");
  revalidatePath("/about");
}

export async function deleteStaff(id: string) {
  const supabase = await createClient();
  await supabase.from("staff").delete().eq("id", id);
  revalidatePath("/admin/staff");
  revalidatePath("/about");
}
