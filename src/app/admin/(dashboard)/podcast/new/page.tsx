import { EpisodeForm } from "../EpisodeForm";
import { createEpisode } from "../actions";

export default async function NewEpisodePage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;

  return (
    <div>
      <h1 className="font-display text-3xl text-white">New Episode</h1>
      <p className="mt-2 text-white/50">Upload a thumbnail and publish immediately.</p>
      <div className="mt-8 max-w-3xl">
        <EpisodeForm action={createEpisode} error={error} />
      </div>
    </div>
  );
}
