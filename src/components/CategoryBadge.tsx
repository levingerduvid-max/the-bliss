import type { Category } from "@/data/categories";
import { categoryColor } from "@/data/categories";
import { accentClasses } from "@/lib/accent";
import { cn } from "@/lib/utils";

export function CategoryBadge({ category, className }: { category: Category; className?: string }) {
  const accent = accentClasses[categoryColor[category]];
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-wider",
        accent.text,
        accent.border,
        accent.bgSoft,
        className
      )}
    >
      {category}
    </span>
  );
}
