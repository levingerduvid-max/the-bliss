import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { EpisodeForm } from "../EpisodeForm";
import { updateEpisode } from "../actions";
import type { PodcastEpisodeRow } from "@/lib/supabase/types";

export default async function EditEpisodePage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ error?: string }>;
}) {
  const { id } = await params;
  const { error } = await searchParams;

  const supabase = await createClient();
  const { data: episode } = await supabase
    .from("podcast_episodes")
    .select("*")
    .eq("id", id)
    .single();

  if (!episode) notFound();

  return (
    <div>
      <h1 className="font-display text-3xl text-white">Edit Episode</h1>
      <p className="mt-2 text-white/50">{(episode as PodcastEpisodeRow).title}</p>
      <div className="mt-8 max-w-3xl">
        <EpisodeForm
          episode={episode as PodcastEpisodeRow}
          action={updateEpisode.bind(null, id)}
          error={error}
        />
      </div>
    </div>
  );
}
