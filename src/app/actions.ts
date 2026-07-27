"use server";

import { createClient } from "@/lib/supabase/server";

export async function subscribeToNewsletter(
  email: string
): Promise<{ success: boolean; error?: string }> {
  const trimmed = email.trim();
  if (!trimmed) {
    return { success: false, error: "Please enter an email address." };
  }

  const supabase = await createClient();
  const { error } = await supabase.from("newsletter_subscribers").insert({ email: trimmed });

  if (error) {
    if (error.code === "23505") {
      // unique violation -- already subscribed, treat as success
      return { success: true };
    }
    return { success: false, error: error.message };
  }

  return { success: true };
}
