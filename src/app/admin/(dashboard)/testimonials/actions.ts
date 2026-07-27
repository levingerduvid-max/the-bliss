"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

function fieldsFromForm(formData: FormData) {
  return {
    name: String(formData.get("name") ?? "").trim(),
    role: String(formData.get("role") ?? "").trim() || null,
    quote: String(formData.get("quote") ?? "").trim(),
    avatar_url: String(formData.get("avatar_url") ?? "").trim() || null,
    display_order: Number(formData.get("display_order") ?? 0),
  };
}

export async function createTestimonial(formData: FormData) {
  const supabase = await createClient();
  await supabase.from("testimonials").insert(fieldsFromForm(formData));
  revalidatePath("/admin/testimonials");
  revalidatePath("/");
}

export async function updateTestimonial(id: string, formData: FormData) {
  const supabase = await createClient();
  await supabase.from("testimonials").update(fieldsFromForm(formData)).eq("id", id);
  revalidatePath("/admin/testimonials");
  revalidatePath("/");
}

export async function deleteTestimonial(id: string) {
  const supabase = await createClient();
  await supabase.from("testimonials").delete().eq("id", id);
  revalidatePath("/admin/testimonials");
  revalidatePath("/");
}
