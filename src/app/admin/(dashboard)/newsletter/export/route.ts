import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { getCurrentProfile } from "@/lib/supabase/auth";
import { toCsv } from "@/lib/csv";

export async function GET() {
  const profile = await getCurrentProfile();
  if (profile?.role !== "owner") {
    return NextResponse.json({ error: "Owner access only" }, { status: 403 });
  }

  const supabase = await createClient();
  const { data: subscribers } = await supabase
    .from("newsletter_subscribers")
    .select("email, created_at")
    .order("created_at", { ascending: false });

  const csv = toCsv(
    ["Email", "Subscribed At"],
    (subscribers ?? []).map((s) => [s.email, s.created_at])
  );

  return new NextResponse(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": "attachment; filename=newsletter-subscribers.csv",
    },
  });
}
