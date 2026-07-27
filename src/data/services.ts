import type { LucideIcon } from "lucide-react";
import { Mic2, CircleDot, Palette, Music4, Dumbbell, HeartHandshake } from "lucide-react";

export type Service = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  icon: LucideIcon;
  color: "blue" | "purple" | "orange" | "lime";
  image: string;
  offerings: string[];
  ctaLabel: string;
};

export const services: Service[] = [
  {
    slug: "music-studio",
    name: "Music Studio",
    tagline: "Professional recording environment",
    description:
      "Echo Studio is a fully equipped recording space built for artists at every stage — from your first freestyle to your next release. Engineers on site, industry-grade gear, and a vibe that keeps the creativity flowing.",
    icon: Mic2,
    color: "purple",
    image:
      "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=1200&q=80",
    offerings: ["Recording", "Mixing", "Production", "Podcast recording", "Vocal sessions"],
    ctaLabel: "Book Studio Time",
  },
  {
    slug: "basketball",
    name: "Basketball Court",
    tagline: "Indoor basketball facility",
    description:
      "A full indoor court open for runs, leagues, and private events. Whether you're getting reps in during open gym or grinding through youth training, the Bliss is where the game gets better.",
    icon: CircleDot,
    color: "orange",
    image:
      "https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=1200&q=80",
    offerings: ["Open gym", "Leagues", "Tournaments", "Private rentals", "Youth training"],
    ctaLabel: "Reserve the Court",
  },
  {
    slug: "art-studio",
    name: "Art Studio",
    tagline: "Creative space for artists",
    description:
      "A dedicated studio for painters, illustrators, and mixed-media artists to create, learn, and show their work. Community projects and exhibitions turn every piece into a shared story.",
    icon: Palette,
    color: "lime",
    image:
      "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=1200&q=80",
    offerings: ["Painting", "Drawing", "Workshops", "Community projects", "Exhibitions"],
    ctaLabel: "Join a Workshop",
  },
  {
    slug: "dance",
    name: "Dance Classes",
    tagline: "Multiple styles, every level",
    description:
      "From first-timers to seasoned movers, our dance program covers the styles our community loves most — with dedicated classes for kids and adults alike.",
    icon: Music4,
    color: "blue",
    image:
      "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&w=1200&q=80",
    offerings: ["Hip Hop", "Contemporary", "Beginner classes", "Kids classes", "Adult classes"],
    ctaLabel: "Find a Class",
  },
  {
    slug: "weight-lifting",
    name: "Weight Lifting",
    tagline: "Fitness area focused on strength",
    description:
      "A no-frills, all-heart strength training space. Certified trainers, structured group workouts, and open gym hours for lifters of every experience level, including dedicated youth fitness programming.",
    icon: Dumbbell,
    color: "orange",
    image:
      "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1200&q=80",
    offerings: ["Personal training", "Group workouts", "Open gym", "Youth fitness"],
    ctaLabel: "Start Training",
  },
  {
    slug: "mental-health",
    name: "Mental Health Resources",
    tagline: "A core focus, not an afterthought",
    description:
      "We believe creativity, sport, and community are powerful tools for mental wellness. Our support groups, workshops, and guest speaker series give people a welcoming, non-clinical space to be heard.",
    icon: HeartHandshake,
    color: "lime",
    image:
      "https://images.unsplash.com/photo-1489533119213-66a5cd877091?auto=format&fit=crop&w=1200&q=80",
    offerings: [
      "Support groups",
      "Wellness workshops",
      "Community discussions",
      "Guest speakers",
      "Local resources",
    ],
    ctaLabel: "Get Support",
  },
];

export function getServiceBySlug(slug: string) {
  return services.find((s) => s.slug === slug);
}
