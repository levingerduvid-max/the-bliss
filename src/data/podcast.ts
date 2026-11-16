export type Episode = {
  slug: string;
  number: number | null;
  title: string;
  description: string;
  date: string;
  duration: string;
  thumbnail: string;
  videoUrl?: string;
  videoId?: string;
};

export const episodes: Episode[] = [
  {
    slug: "ep-12-building-a-third-place",
    number: 12,
    title: "Building a Third Place for Albuquerque's Youth",
    description:
      "The founders sit down to talk about why The Bliss exists, the gap it's filling in the city, and what's coming next.",
    date: "2026-07-10",
    duration: "48 min",
    thumbnail:
      "https://images.unsplash.com/photo-1478737270239-2f02b77fc618?auto=format&fit=crop&w=1200&q=80",
  },
  {
    slug: "ep-11-from-the-court-to-the-booth",
    number: 11,
    title: "From the Court to the Booth",
    description:
      "A local athlete turned artist on balancing basketball, music, and mental health during a breakout year.",
    date: "2026-06-26",
    duration: "41 min",
    thumbnail:
      "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=1200&q=80",
  },
  {
    slug: "ep-10-mental-health-in-the-culture",
    number: 10,
    title: "Mental Health in the Culture",
    description:
      "A licensed counselor joins us to break down why community spaces matter for mental wellness — and how to actually ask for help.",
    date: "2026-06-12",
    duration: "55 min",
    thumbnail:
      "https://images.unsplash.com/photo-1573497491208-6b1acb260507?auto=format&fit=crop&w=1200&q=80",
  },
  {
    slug: "ep-09-art-as-a-way-out",
    number: 9,
    title: "Art as a Way Out",
    description:
      "Three local artists on how painting and community projects changed the direction of their lives.",
    date: "2026-05-29",
    duration: "37 min",
    thumbnail:
      "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=1200&q=80",
  },
];

export function getEpisodeBySlug(slug: string) {
  return episodes.find((e) => e.slug === slug);
}
