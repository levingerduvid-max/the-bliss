export type Accent = "blue" | "purple" | "orange" | "lime";

type AccentClasses = {
  text: string;
  bg: string;
  bgSoft: string;
  border: string;
  glow: string;
  gradient: string;
};

export const accentClasses: Record<Accent, AccentClasses> = {
  blue: {
    text: "text-blue",
    bg: "bg-blue",
    bgSoft: "bg-blue/10",
    border: "border-blue/40",
    glow: "shadow-glow",
    gradient: "from-blue to-purple",
  },
  purple: {
    text: "text-purple",
    bg: "bg-purple",
    bgSoft: "bg-purple/10",
    border: "border-purple/40",
    glow: "shadow-glow-purple",
    gradient: "from-purple to-orange",
  },
  orange: {
    text: "text-orange",
    bg: "bg-orange",
    bgSoft: "bg-orange/10",
    border: "border-orange/40",
    glow: "shadow-glow",
    gradient: "from-orange to-lime",
  },
  lime: {
    text: "text-lime",
    bg: "bg-lime",
    bgSoft: "bg-lime/10",
    border: "border-lime/40",
    glow: "shadow-glow-lime",
    gradient: "from-lime to-blue",
  },
};
