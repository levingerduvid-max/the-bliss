import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { CompetitionForm } from "../CompetitionForm";
import { updateCompetition } from "../actions";
import type { CompetitionRow } from "@/lib/supabase/types";

export default async function EditCompetitionPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ error?: string }>;
}) {
  const { id } = await params;
  const { error } = await searchParams;

  const supabase = await createClient();
  const { data: competition } = await supabase
    .from("competitions")
    .select("*")
    .eq("id", id)
    .single();

  if (!competition) notFound();

  return (
    <div>
      <h1 className="font-display text-3xl text-white">Edit Competition</h1>
      <p className="mt-2 text-white/50">{(competition as CompetitionRow).title}</p>
      <div className="mt-8 max-w-3xl">
        <CompetitionForm
          competition={competition as CompetitionRow}
          action={updateCompetition.bind(null, id)}
          error={error}
        />
      </div>
    </div>
  );
}
