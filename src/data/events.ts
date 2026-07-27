import type { Category } from "./categories";

export type EventItem = {
  id?: string;
  slug: string;
  title: string;
  category: Category;
  description: string;
  date: string | null;
  time: string;
  location: string;
  price: string | null;
  spotsTotal: number;
  spotsLeft: number;
  registrationUrl: string;
  image: string;
  featured?: boolean;
  soldOut?: boolean;
  gallery?: string[];
};

export const events: EventItem[] = [
  {
    slug: "midnight-hoops-tournament",
    title: "Midnight Hoops 3v3 Tournament",
    category: "Basketball",
    description:
      "Late-night 3v3 run for ballers 16+. Bring a squad or get drafted courtside. DJ, concessions, and trophies for the top three teams.",
    date: "2026-08-08",
    time: "9:00 PM – 1:00 AM",
    location: "The Bliss Main Court",
    price: "$20 / team member",
    spotsTotal: 96,
    spotsLeft: 14,
    registrationUrl: "#register",
    image:
      "https://images.unsplash.com/photo-1519861531473-9200262188bf?auto=format&fit=crop&w=1200&q=80",
    featured: true,
  },
  {
    slug: "bliss-sessions-open-mic",
    title: "Bliss Sessions: Open Mic Night",
    category: "Music",
    description:
      "Our monthly open mic for singers, rappers, poets, and musicians. Sign up at the door, first 20 acts guaranteed a slot on stage.",
    date: "2026-08-14",
    time: "7:00 PM – 10:00 PM",
    location: "Echo Studio Stage",
    price: "Free entry",
    spotsTotal: 150,
    spotsLeft: 62,
    registrationUrl: "#register",
    image:
      "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=1200&q=80",
    featured: true,
  },
  {
    slug: "canvas-and-culture",
    title: "Canvas & Culture: Community Mural Day",
    category: "Art",
    description:
      "Grab a brush and add your piece to the community mural wall. All materials provided, all skill levels welcome, family friendly.",
    date: "2026-08-16",
    time: "12:00 PM – 5:00 PM",
    location: "The Bliss Art Studio",
    price: "Free",
    spotsTotal: 60,
    spotsLeft: 23,
    registrationUrl: "#register",
    image:
      "https://images.unsplash.com/photo-1541961017774-22349e4a1262?auto=format&fit=crop&w=1200&q=80",
  },
  {
    slug: "hip-hop-showcase",
    title: "Hip Hop Showcase: Fall Preview",
    category: "Dance",
    description:
      "Our dance crews preview fall choreography ahead of the season. Guest judges, crowd vote, and open floor freestyle after the show.",
    date: "2026-08-22",
    time: "6:30 PM – 9:00 PM",
    location: "The Bliss Main Court",
    price: "$10",
    spotsTotal: 200,
    spotsLeft: 0,
    registrationUrl: "#register",
    image:
      "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&w=1200&q=80",
    soldOut: true,
  },
  {
    slug: "iron-circle-strength-jam",
    title: "Iron Circle Strength Jam",
    category: "Fitness",
    description:
      "Partner-based strength circuit for all levels. Coaches on the floor the whole time, modifications offered for every movement.",
    date: "2026-08-29",
    time: "10:00 AM – 12:00 PM",
    location: "The Bliss Weight Room",
    price: "$15",
    spotsTotal: 40,
    spotsLeft: 9,
    registrationUrl: "#register",
    image:
      "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=1200&q=80",
  },
  {
    slug: "community-cookout",
    title: "The Bliss Community Cookout",
    category: "Community",
    description:
      "Free food, music, and games for the whole neighborhood. Come meet the coaches, mentors, and crew behind The Bliss.",
    date: "2026-09-05",
    time: "2:00 PM – 6:00 PM",
    location: "The Bliss Courtyard",
    price: "Free",
    spotsTotal: 300,
    spotsLeft: 180,
    registrationUrl: "#register",
    image:
      "https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?auto=format&fit=crop&w=1200&q=80",
    featured: true,
  },
  {
    slug: "real-talk-circle",
    title: "Real Talk: A Mental Health Circle",
    category: "Mental Health",
    description:
      "A judgment-free peer support circle facilitated by a licensed counselor. Open topic, confidential, and open to anyone who needs a seat.",
    date: "2026-09-10",
    time: "6:00 PM – 7:30 PM",
    location: "The Bliss Wellness Room",
    price: "Free",
    spotsTotal: 25,
    spotsLeft: 11,
    registrationUrl: "#register",
    image:
      "https://images.unsplash.com/photo-1573497491208-6b1acb260507?auto=format&fit=crop&w=1200&q=80",
  },
  {
    slug: "bliss-classic-3v3",
    title: "The Bliss Classic 3v3 Championship",
    category: "Competitions",
    description:
      "Our biggest tournament of the year. Cash prizes, sponsor gear, and bragging rights for a full year. Divisions for youth, open, and women's brackets.",
    date: "2026-09-19",
    time: "9:00 AM – 8:00 PM",
    location: "The Bliss Main Court",
    price: "$40 / team member",
    spotsTotal: 128,
    spotsLeft: 37,
    registrationUrl: "#register",
    image:
      "https://images.unsplash.com/photo-1608245449230-4ac19066d2d0?auto=format&fit=crop&w=1200&q=80",
    featured: true,
  },
];

export function getEventBySlug(slug: string) {
  return events.find((e) => e.slug === slug);
}

export function getFeaturedEvents() {
  return events.filter((e) => e.featured);
}

export function getUpcomingEvents() {
  return [...events].sort((a, b) => ((a.date ?? "") > (b.date ?? "") ? 1 : -1));
}
