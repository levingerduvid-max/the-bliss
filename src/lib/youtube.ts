import type { Episode } from "@/data/podcast";

// Public channel info. The channel ID can be overridden with the YOUTUBE_CHANNEL_ID env var.
export const YOUTUBE_CHANNEL_URL = "https://www.youtube.com/@Blissraw-z1s";
const YOUTUBE_CHANNEL_ID = process.env.YOUTUBE_CHANNEL_ID ?? "UCVYveCDBCgegw0c3zfVurNg";

export function extractYouTubeId(url?: string | null): string | null {
  if (!url) return null;
  const match = url.match(
    /(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/))([A-Za-z0-9_-]{11})/
  );
  return match ? match[1] : null;
}

function decodeEntities(value: string): string {
  return value
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'");
}

/**
 * Reads the channel's public RSS feed (no API key needed). YouTube lists the
 * ~15 most recent uploads. Cached for 15 minutes so new episodes appear on
 * their own without hammering YouTube on every page view.
 */
export async function fetchYouTubeEpisodes(): Promise<Episode[]> {
  try {
    const res = await fetch(
      `https://www.youtube.com/feeds/videos.xml?channel_id=${YOUTUBE_CHANNEL_ID}`,
      { next: { revalidate: 900 } }
    );
    if (!res.ok) return [];

    const xml = await res.text();
    const episodes: Episode[] = [];

    for (const entry of xml.split("<entry>").slice(1)) {
      const id = entry.match(/<yt:videoId>([^<]+)<\/yt:videoId>/)?.[1];
      const title = entry.match(/<title>([^<]*)<\/title>/)?.[1];
      const published = entry.match(/<published>([^<]+)<\/published>/)?.[1];
      const description = entry.match(/<media:description>([\s\S]*?)<\/media:description>/)?.[1];
      if (!id || !title || !published) continue;

      episodes.push({
        slug: `yt-${id}`,
        number: null,
        title: decodeEntities(title),
        description: description?.trim()
          ? decodeEntities(description.trim())
          : "Watch the full episode on The Bliss Podcast.",
        date: published.slice(0, 10),
        duration: "",
        thumbnail: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
        videoUrl: `https://www.youtube.com/watch?v=${id}`,
        videoId: id,
      });
    }

    return episodes;
  } catch {
    // YouTube unreachable -- the site just falls back to manually added episodes.
    return [];
  }
}
