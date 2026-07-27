import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { getCurrentProfile } from "@/lib/supabase/auth";
import { toCsv } from "@/lib/csv";

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const profile = await getCurrentProfile();
  if (profile?.role !== "owner") {
    return NextResponse.json({ error: "Owner access only" }, { status: 403 });
  }

  const { id } = await params;
  const supabase = await createClient();

  const [{ data: competition }, { data: registrations }] = await Promise.all([
    supabase.from("competitions").select("title, slug").eq("id", id).single(),
    supabase
      .from("competition_registrations")
      .select("team_name, contact_name, email, phone, members, notes, created_at")
      .eq("competition_id", id)
      .order("created_at", { ascending: false }),
  ]);

  const csv = toCsv(
    ["Team / Act", "Contact Name", "Email", "Phone", "Members", "Notes", "Signed Up At"],
    (registrations ?? []).map((r) => [
      r.team_name,
      r.contact_name,
      r.email,
      r.phone,
      r.members,
      r.notes,
      r.created_at,
    ])
  );

  const filename = competition?.slug ? `${competition.slug}-signups.csv` : "competition-signups.csv";

  return new NextResponse(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename=${filename}`,
    },
  });
}
