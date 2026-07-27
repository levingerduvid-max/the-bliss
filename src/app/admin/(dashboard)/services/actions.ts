"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

function parseOfferings(raw: string): string[] {
  return raw
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
}

function serviceFieldsFromForm(formData: FormData) {
  return {
    slug: String(formData.get("slug") ?? "").trim(),
    name: String(formData.get("name") ?? "").trim(),
    tagline: String(formData.get("tagline") ?? "").trim() || null,
    description: String(formData.get("description") ?? ""),
    icon_name: String(formData.get("icon_name") ?? "Sparkles").trim() || "Sparkles",
    color: String(formData.get("color") ?? "blue"),
    image_url: String(formData.get("image_url") ?? "").trim() || null,
    offerings: parseOfferings(String(formData.get("offerings") ?? "")),
    cta_label: String(formData.get("cta_label") ?? "Learn More").trim() || "Learn More",
    display_order: Number(formData.get("display_order") ?? 0),
  };
}

export async function createService(formData: FormData) {
  const supabase = await createClient();
  const fields = serviceFieldsFromForm(formData);

  const { error } = await supabase.from("services").insert(fields);
  if (error) {
    redirect(`/admin/services/new?error=${encodeURIComponent(error.message)}`);
  }

  revalidatePath("/admin/services");
  revalidatePath("/services");
  revalidatePath("/");
  redirect("/admin/services");
}

export async function updateService(id: string, formData: FormData) {
  const supabase = await createClient();
  const fields = serviceFieldsFromForm(formData);

  const { error } = await supabase.from("services").update(fields).eq("id", id);
  if (error) {
    redirect(`/admin/services/${id}?error=${encodeURIComponent(error.message)}`);
  }

  revalidatePath("/admin/services");
  revalidatePath("/services");
  revalidatePath(`/services/${fields.slug}`);
  revalidatePath("/");
  redirect("/admin/services");
}

export async function deleteService(id: string) {
  const supabase = await createClient();
  await supabase.from("services").delete().eq("id", id);
  revalidatePath("/admin/services");
  revalidatePath("/services");
  revalidatePath("/");
}
