"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { getCurrentProfile } from "@/lib/supabase/auth";

async function assertOwner() {
  const profile = await getCurrentProfile();
  if (profile?.role !== "owner") {
    throw new Error("Only the Owner can manage the admin team.");
  }
}

export async function inviteAdmin(formData: FormData) {
  await assertOwner();

  const email = String(formData.get("email") ?? "").trim();
  const fullName = String(formData.get("full_name") ?? "").trim();
  const role = String(formData.get("role") ?? "editor");

  const admin = createAdminClient();
  const { data, error } = await admin.auth.admin.inviteUserByEmail(email, {
    data: { full_name: fullName || email },
  });

  if (error) {
    redirect(`/admin/team?error=${encodeURIComponent(error.message)}`);
  }

  // handle_new_user() trigger creates the profile row with role 'editor' by default.
  // If the owner asked to invite another owner, promote them now.
  if (role === "owner" && data.user) {
    const supabase = await createClient();
    await supabase.from("profiles").update({ role: "owner" }).eq("id", data.user.id);
  }

  revalidatePath("/admin/team");
}

export async function updateRole(id: string, formData: FormData) {
  await assertOwner();

  const role = String(formData.get("role") ?? "editor");
  const supabase = await createClient();
  await supabase.from("profiles").update({ role }).eq("id", id);

  revalidatePath("/admin/team");
}

export async function removeAdmin(id: string) {
  await assertOwner();

  const admin = createAdminClient();
  await admin.auth.admin.deleteUser(id);

  revalidatePath("/admin/team");
}
