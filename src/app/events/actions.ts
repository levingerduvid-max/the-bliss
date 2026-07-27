"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

export async function registerForEvent(
  eventId: string,
  eventSlug: string,
  formData: FormData
): Promise<{ success: boolean; error?: string }> {
  const supabase = await createClient();

  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const phone = String(formData.get("phone") ?? "").trim() || null;
  const party_size = Number(formData.get("party_size") ?? 1) || 1;
  const notes = String(formData.get("notes") ?? "").trim() || null;

  if (!name || !email) {
    return { success: false, error: "Name and email are required." };
  }

  const { error } = await supabase.from("event_registrations").insert({
    event_id: eventId,
    name,
    email,
    phone,
    party_size,
    notes,
  });

  if (error) {
    return { success: false, error: error.message };
  }

  revalidatePath(`/events/${eventSlug}`);
  revalidatePath("/admin/events");
  return { success: true };
}
