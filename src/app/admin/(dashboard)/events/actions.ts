"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

function parseGallery(raw: string): string[] {
  return raw
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
}

function eventFieldsFromForm(formData: FormData) {
  return {
    slug: String(formData.get("slug") ?? "").trim(),
    title: String(formData.get("title") ?? "").trim(),
    category: String(formData.get("category") ?? ""),
    description: String(formData.get("description") ?? ""),
    event_date: String(formData.get("event_date") ?? "").trim() || null,
    event_time: String(formData.get("event_time") ?? ""),
    location: String(formData.get("location") ?? ""),
    price: String(formData.get("price") ?? "").trim() || null,
    spots_total: Number(formData.get("spots_total") ?? 0),
    registration_url: String(formData.get("registration_url") ?? "").trim() || null,
    image_url: String(formData.get("image_url") ?? "").trim() || null,
    featured: formData.get("featured") === "on",
    sold_out: formData.get("sold_out") === "on",
    gallery: parseGallery(String(formData.get("gallery") ?? "")),
  };
}

export async function createEvent(formData: FormData) {
  const supabase = await createClient();
  const fields = eventFieldsFromForm(formData);

  const { error } = await supabase.from("events").insert(fields);
  if (error) {
    redirect(`/admin/events/new?error=${encodeURIComponent(error.message)}`);
  }

  revalidatePath("/admin/events");
  revalidatePath("/events");
  revalidatePath("/");
  redirect("/admin/events");
}

export async function updateEvent(id: string, formData: FormData) {
  const supabase = await createClient();
  const fields = eventFieldsFromForm(formData);

  const { error } = await supabase.from("events").update(fields).eq("id", id);
  if (error) {
    redirect(`/admin/events/${id}?error=${encodeURIComponent(error.message)}`);
  }

  revalidatePath("/admin/events");
  revalidatePath("/events");
  revalidatePath(`/events/${fields.slug}`);
  revalidatePath("/");
  redirect("/admin/events");
}

export async function deleteEvent(id: string) {
  const supabase = await createClient();
  await supabase.from("events").delete().eq("id", id);
  revalidatePath("/admin/events");
  revalidatePath("/events");
  revalidatePath("/");
}

export async function deleteEventRegistration(eventId: string, registrationId: string) {
  const supabase = await createClient();
  await supabase.from("event_registrations").delete().eq("id", registrationId);
  revalidatePath(`/admin/events/${eventId}/registrations`);
  revalidatePath("/admin");
}

export async function setEventRegistrationPaid(
  eventId: string,
  registrationId: string,
  paid: boolean
) {
  const supabase = await createClient();
  await supabase
    .from("event_registrations")
    .update({ paid, paid_at: paid ? new Date().toISOString() : null })
    .eq("id", registrationId);
  revalidatePath(`/admin/events/${eventId}/registrations`);
}
