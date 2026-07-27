"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

export async function registerForCompetition(
  competitionId: string,
  formData: FormData
): Promise<{ success: boolean; error?: string }> {
  const supabase = await createClient();

  const team_name = String(formData.get("team_name") ?? "").trim() || null;
  const contact_name = String(formData.get("contact_name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const phone = String(formData.get("phone") ?? "").trim() || null;
  const members = String(formData.get("members") ?? "").trim() || null;
  const notes = String(formData.get("notes") ?? "").trim() || null;

  if (!contact_name || !email) {
    return { success: false, error: "Contact name and email are required." };
  }

  const { error } = await supabase.from("competition_registrations").insert({
    competition_id: competitionId,
    team_name,
    contact_name,
    email,
    phone,
    members,
    notes,
  });

  if (error) {
    return { success: false, error: error.message };
  }

  revalidatePath("/competitions");
  revalidatePath("/admin/competitions");
  return { success: true };
}
