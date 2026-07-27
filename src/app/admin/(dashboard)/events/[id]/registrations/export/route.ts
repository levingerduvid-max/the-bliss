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
    supabase.from("events").select("title, slug, price").eq("id", id).single(),
    supabase
      .from("event_registrations")
      .select("name, email, phone, party_size, notes, paid, paid_at, created_at")
      .eq("event_id", id)
      .order("created_at", { ascending: false }),
  ]);

  const isPaidEvent = Boolean(event?.price);
  const header = ["Name", "Email", "Phone", "Party Size", "Notes"];
  if (isPaidEvent) header.push("Paid", "Paid At");
  header.push("Signed Up At");

  const csv = toCsv(
    header,
    (registrations ?? []).map((r) => {
      const row: unknown[] = [r.name, r.email, r.phone, r.party_size, r.notes];
      if (isPaidEvent) row.push(r.paid ? "Yes" : "No", r.paid_at ?? "");
      row.push(r.created_at);
      return row;
    })
  );

  const filename = event?.slug ? `${event.slug}-signups.csv` : "event-signups.csv";

  return new NextResponse(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename=${filename}`,
    },
  });
}
