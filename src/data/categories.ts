import type { Accent } from "@/lib/accent";

export type Category =
  | "Basketball"
  | "Music"
  | "Art"
  | "Dance"
  | "Fitness"
  | "Community"
  | "Mental Health"
  | "Competitions";

export const categories: Category[] = [
  "Basketball",
  "Music",
  "Art",
  "Dance",
  "Fitness",
  "Community",
  "Mental Health",
  "Competitions",
];

export const categoryColor: Record<Category, Accent> = {
  Basketball: "orange",
  Music: "purple",
  Art: "lime",
  Dance: "blue",
  Fitness: "orange",
  Community: "blue",
  "Mental Health": "lime",
  Competitions: "purple",
};
