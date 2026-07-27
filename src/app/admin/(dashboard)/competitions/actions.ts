"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

function competitionFieldsFromForm(formData: FormData) {
  return {
    slug: String(formData.get("slug") ?? "").trim(),
    title: String(formData.get("title") ?? "").trim(),
    status: String(formData.get("status") ?? "upcoming"),
    category: String(formData.get("category") ?? ""),
    competition_date: String(formData.get("competition_date") ?? "").trim() || null,
    location: String(formData.get("location") ?? ""),
    prize: String(formData.get("prize") ?? "").trim() || null,
    description: String(formData.get("description") ?? ""),
    image_url: String(formData.get("image_url") ?? "").trim() || null,
  };
}

export async function createCompetition(formData: FormData) {
  const supabase = await createClient();
  const fields = competitionFieldsFromForm(formData);

  const { error } = await supabase.from("competitions").insert(fields);
  if (error) {
    redirect(`/admin/competitions/new?error=${encodeURIComponent(error.message)}`);
  }

  revalidatePath("/admin/competitions");
  revalidatePath("/competitions");
  redirect("/admin/competitions");
}

export async function updateCompetition(id: string, formData: FormData) {
  const supabase = await createClient();
  const fields = competitionFieldsFromForm(formData);

  const { error } = await supabase.from("competitions").update(fields).eq("id", id);
  if (error) {
    redirect(`/admin/competitions/${id}?error=${encodeURIComponent(error.message)}`);
  }

  revalidatePath("/admin/competitions");
  revalidatePath("/competitions");
  redirect("/admin/competitions");
}

export async function deleteCompetition(id: string) {
  const supabase = await createClient();
  await supabase.from("competitions").delete().eq("id", id);
  revalidatePath("/admin/competitions");
  revalidatePath("/competitions");
}

export async function deleteCompetitionRegistration(competitionId: string, registrationId: string) {
  const supabase = await createClient();
  await supabase.from("competition_registrations").delete().eq("id", registrationId);
  revalidatePath(`/admin/competitions/${competitionId}/registrations`);
  revalidatePath("/admin");
}

export async function createPastWinner(formData: FormData) {
  const supabase = await createClient();
  const event_label = String(formData.get("event_label") ?? "").trim();
  const winner = String(formData.get("winner") ?? "").trim();
  const detail = String(formData.get("detail") ?? "").trim() || null;

  if (event_label && winner) {
    await supabase.from("past_winners").insert({ event_label, winner, detail });
  }

  revalidatePath("/admin/competitions");
  revalidatePath("/competitions");
}

export async function deletePastWinner(id: string) {
  const supabase = await createClient();
  await supabase.from("past_winners").delete().eq("id", id);
  revalidatePath("/admin/competitions");
  revalidatePath("/competitions");
}
