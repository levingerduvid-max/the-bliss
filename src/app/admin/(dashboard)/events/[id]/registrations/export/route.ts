import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { getCurrentProfile } from "@/lib/supabase/auth";
import { toCsv } from "@/lib/csv";

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const profile = await getCurrentProfile();
  if (!profile) {
    return NextResponse.json({ error: "Not authorized" }, { status: 403 });
  }

  const { id } = await params;
  const supabase = await createClient();

  const [{ data: event }, { data: registrations }] = await Promise.all([
    supabase.from("events").select("title, slug").eq("id", id).single(),
    supabase
      .from("event_registrations")
      .select("name, email, phone, party_size, notes, created_at")
      .eq("event_id", id)
      .order("created_at", { ascending: false }),
  ]);

  const csv = toCsv(
    ["Name", "Email", "Phone", "Party Size", "Notes", "Signed Up At"],
    (registrations ?? []).map((r) => [r.name, r.email, r.phone, r.party_size, r.notes, r.created_at])
  );

  const filename = event?.slug ? `${event.slug}-signups.csv` : "event-signups.csv";

  return new NextResponse(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename=${filename}`,
    },
  });
}
