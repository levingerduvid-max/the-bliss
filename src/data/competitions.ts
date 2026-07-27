export type Competition = {
  id?: string;
  slug: string;
  title: string;
  status: "upcoming" | "open" | "past";
  category: string;
  date: string | null;
  location: string;
  prize: string | null;
  description: string;
  image: string;
};

export const competitions: Competition[] = [
  {
    slug: "bliss-classic-3v3",
    title: "The Bliss Classic 3v3 Championship",
    status: "open",
    category: "Basketball",
    date: "2026-09-19",
    location: "The Bliss Main Court",
    prize: "$1,500 cash + sponsor gear",
    description:
      "Our flagship tournament with divisions for youth, open, and women's brackets. Registration closes two weeks before tip-off.",
    image:
      "https://images.unsplash.com/photo-1608245449230-4ac19066d2d0?auto=format&fit=crop&w=1200&q=80",
  },
  {
    slug: "bliss-battle-rap-cypher",
    title: "Bliss Battle: Open Cypher Series",
    status: "open",
    category: "Music",
    date: "2026-08-30",
    location: "Echo Studio Stage",
    prize: "$500 + studio time package",
    description:
      "A bracket-style freestyle and written bars competition. All experience levels welcome, sign-ups close day-of until full.",
    image:
      "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=1200&q=80",
  },
  {
    slug: "canvas-clash",
    title: "Canvas Clash: Live Paint Battle",
    status: "upcoming",
    category: "Art",
    date: "2026-10-11",
    location: "The Bliss Art Studio",
    prize: "$400 + featured gallery wall",
    description:
      "Artists paint live, head-to-head, on a timer, in front of a crowd that votes for the winner. Details drop soon.",
    image:
      "https://images.unsplash.com/photo-1541961017774-22349e4a1262?auto=format&fit=crop&w=1200&q=80",
  },
  {
    slug: "summer-hoops-2026",
    title: "Summer Hoops Invitational",
    status: "past",
    category: "Basketball",
    date: "2026-06-14",
    location: "The Bliss Main Court",
    prize: "$1,000 cash",
    description: "16 teams, one champion. The Uptown Ballers took the crown in a buzzer-beater final.",
    image:
      "https://images.unsplash.com/photo-1519861531473-9200262188bf?auto=format&fit=crop&w=1200&q=80",
  },
];

export const pastWinners = [
  {
    event: "Summer Hoops Invitational 2026",
    winner: "Uptown Ballers",
    detail: "Won on a buzzer-beater three in the championship final.",
  },
  {
    event: "Bliss Battle Rap Cypher, Spring 2026",
    winner: "MC Solstice",
    detail: "Undefeated across four rounds of freestyle battles.",
  },
  {
    event: "Canvas Clash, Winter 2025",
    winner: "Jordan Vigil",
    detail: "A live mural piece that now hangs permanently in The Bliss lobby.",
  },
];
