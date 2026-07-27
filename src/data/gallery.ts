export type GalleryItem = {
  id: string;
  category: "Events" | "Basketball" | "Music" | "Art" | "Dance" | "Community";
  image: string;
  caption: string;
};

export const galleryItems: GalleryItem[] = [
  {
    id: "g1",
    category: "Basketball",
    image:
      "https://images.unsplash.com/photo-1519861531473-9200262188bf?auto=format&fit=crop&w=900&q=80",
    caption: "Championship point at the Summer Hoops Invitational",
  },
  {
    id: "g2",
    category: "Music",
    image:
      "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=900&q=80",
    caption: "Late night session in Echo Studio",
  },
  {
    id: "g3",
    category: "Art",
    image:
      "https://images.unsplash.com/photo-1541961017774-22349e4a1262?auto=format&fit=crop&w=900&q=80",
    caption: "Community mural day",
  },
  {
    id: "g4",
    category: "Dance",
    image:
      "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&w=900&q=80",
    caption: "Hip hop showcase rehearsal",
  },
  {
    id: "g5",
    category: "Community",
    image:
      "https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?auto=format&fit=crop&w=900&q=80",
    caption: "Neighbors at the Bliss community cookout",
  },
  {
    id: "g6",
    category: "Events",
    image:
      "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=900&q=80",
    caption: "Open mic night crowd",
  },
  {
    id: "g7",
    category: "Basketball",
    image:
      "https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=900&q=80",
    caption: "Youth training on the main court",
  },
  {
    id: "g8",
    category: "Community",
    image:
      "https://images.unsplash.com/photo-1489533119213-66a5cd877091?auto=format&fit=crop&w=900&q=80",
    caption: "Real Talk mental health circle",
  },
];
