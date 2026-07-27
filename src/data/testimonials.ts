export type Testimonial = {
  name: string;
  role: string;
  quote: string;
  avatar: string;
};

export const testimonials: Testimonial[] = [
  {
    name: "Marcus T.",
    role: "Open Gym Regular",
    quote:
      "This place gave my kid somewhere to go after school that isn't just a gym — it's a whole community. He's made friends here he'll have for life.",
    avatar: "https://images.unsplash.com/photo-1633332755192-727a05c4013d?auto=format&fit=crop&w=200&q=80",
  },
  {
    name: "Alicia R.",
    role: "Echo Studio Artist",
    quote:
      "I recorded my first EP in Echo Studio and honestly, the environment gave me the confidence to actually finish it. Nobody made me feel like I didn't belong.",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80",
  },
  {
    name: "Devon K.",
    role: "Real Talk Circle Member",
    quote:
      "The mental health circle here is the only reason I started actually talking about what I was going through instead of bottling it up.",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
  },
  {
    name: "Priya N.",
    role: "Parent of Dance Student",
    quote:
      "My daughter looks forward to hip hop class every single week. It's the highlight of her month, not just a class on a schedule.",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80",
  },
];
