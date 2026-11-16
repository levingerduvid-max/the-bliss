import { createClient } from "@/lib/supabase/server";
import { mapEpisode } from "@/lib/mappers";
import { fetchYouTubeEpisodes } from "@/lib/youtube";
import type { Episode } from "@/data/podcast";
import type { PodcastEpisodeRow } from "@/lib/supabase/types";

/**
 * Episodes added manually in the admin + the latest uploads from the YouTube
 * channel, newest first. If an admin episode points at a YouTube video that's
 * also in the feed, the admin version wins (custom title/description/thumbnail).
 */
export async function getAllEpisodes(): Promise<Episode[]> {
  const supabase = await createClient();

  const [{ data: rows }, youtubeEpisodes] = await Promise.all([
    supabase.from("podcast_episodes").select("*"),
    fetchYouTubeEpisodes(),
  ]);

  const manual = ((rows as PodcastEpisodeRow[] | null) ?? []).map(mapEpisode);
  const manualVideoIds = new Set(manual.map((e) => e.videoId).filter(Boolean));
  const fromYouTube = youtubeEpisodes.filter((e) => !manualVideoIds.has(e.videoId));

  return [...manual, ...fromYouTube].sort((a, b) => b.date.localeCompare(a.date));
}
