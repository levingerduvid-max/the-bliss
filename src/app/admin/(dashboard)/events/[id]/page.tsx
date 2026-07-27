import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { EventForm } from "../EventForm";
import { updateEvent } from "../actions";
import type { EventRow } from "@/lib/supabase/types";

export default async function EditEventPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ error?: string }>;
}) {
  const { id } = await params;
  const { error } = await searchParams;

  const supabase = await createClient();
  const { data: event } = await supabase.from("events").select("*").eq("id", id).single();

  if (!event) notFound();

  return (
    <div>
      <h1 className="font-display text-3xl text-white">Edit Event</h1>
      <p className="mt-2 text-white/50">{(event as EventRow).title}</p>
      <div className="mt-8 max-w-3xl">
        <EventForm event={event as EventRow} action={updateEvent.bind(null, id)} error={error} />
      </div>
    </div>
  );
}
