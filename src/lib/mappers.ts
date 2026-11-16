import type {
  EventRow,
  CompetitionRow,
  PodcastEpisodeRow,
  GalleryItemRow,
  ServiceRow,
  TestimonialRow,
} from "@/lib/supabase/types";
import type { EventItem } from "@/data/events";
import type { Competition } from "@/data/competitions";
import type { Episode } from "@/data/podcast";
import type { GalleryItem } from "@/data/gallery";
import type { Service } from "@/data/services";
import type { Testimonial } from "@/data/testimonials";
import type { Category } from "@/data/categories";
import { getIcon } from "@/lib/icon-registry";
import { extractYouTubeId } from "@/lib/youtube";

export const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?auto=format&fit=crop&w=1200&q=80";

export function mapEvent(row: EventRow): EventItem {
  const spotsLeft = Math.max(row.spots_total - row.registrations_count, 0);
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    category: row.category as Category,
    description: row.description,
    date: row.event_date,
    time: row.event_time,
    location: row.location,
    price: row.price,
    spotsTotal: row.spots_total,
    spotsLeft,
    registrationUrl: row.registration_url ?? "",
    image: row.image_url ?? FALLBACK_IMAGE,
    featured: row.featured,
    soldOut: row.sold_out || (row.spots_total > 0 && spotsLeft <= 0),
    gallery: row.gallery,
  };
}

export function mapCompetition(row: CompetitionRow): Competition {
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    status: row.status,
    category: row.category,
    date: row.competition_date,
    location: row.location,
    prize: row.prize,
    description: row.description,
    image: row.image_url ?? FALLBACK_IMAGE,
  };
}

export function mapEpisode(row: PodcastEpisodeRow): Episode {
  return {
    slug: row.slug,
    number: row.number,
    title: row.title,
    description: row.description,
    date: row.episode_date,
    duration: row.duration ?? "",
    thumbnail: row.thumbnail_url ?? FALLBACK_IMAGE,
    videoUrl: row.video_url ?? undefined,
    videoId: extractYouTubeId(row.video_url) ?? undefined,
  };
}

export function mapGalleryItem(row: GalleryItemRow): GalleryItem {
  return {
    id: row.id,
    category: row.category as GalleryItem["category"],
    image: row.image_url,
    caption: row.caption,
  };
}

export function mapService(row: ServiceRow): Service {
  return {
    slug: row.slug,
    name: row.name,
    tagline: row.tagline ?? "",
    description: row.description,
    icon: getIcon(row.icon_name),
    color: row.color,
    image: row.image_url ?? FALLBACK_IMAGE,
    offerings: row.offerings,
    ctaLabel: row.cta_label,
  };
}

export function mapTestimonial(row: TestimonialRow): Testimonial {
  return {
    name: row.name,
    role: row.role ?? "",
    quote: row.quote,
    avatar: row.avatar_url ?? FALLBACK_IMAGE,
  };
}
