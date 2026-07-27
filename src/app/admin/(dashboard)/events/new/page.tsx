import { EventForm } from "../EventForm";
import { createEvent } from "../actions";

export default async function NewEventPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;

  return (
    <div>
      <h1 className="font-display text-3xl text-white">New Event</h1>
      <p className="mt-2 text-white/50">Fill this out and it goes live immediately.</p>
      <div className="mt-8 max-w-3xl">
        <EventForm action={createEvent} error={error} />
      </div>
    </div>
  );
}
