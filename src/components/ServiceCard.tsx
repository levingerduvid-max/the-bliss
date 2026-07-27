import Image from "next/image";
import Link from "next/link";
import type { Service } from "@/data/services";
import { accentClasses } from "@/lib/accent";

export function ServiceCard({ service }: { service: Service }) {
  const accent = accentClasses[service.color];
  const Icon = service.icon;

  return (
    <Link
      href={`/services/${service.slug}`}
      className="focus-ring group grain-card relative flex flex-col overflow-hidden rounded-2xl border border-line transition-transform duration-300 hover:-translate-y-1"
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden">
        <Image
          src={service.image}
          alt={service.name}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
        <div
          className={`absolute left-4 top-4 flex h-11 w-11 items-center justify-center rounded-xl border ${accent.border} ${accent.bgSoft} backdrop-blur`}
        >
          <Icon size={20} className={accent.text} />
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-2 p-6">
        <p className={`text-xs font-semibold uppercase tracking-widest ${accent.text}`}>
          {service.tagline}
        </p>
        <h3 className="font-display text-2xl text-white">{service.name}</h3>
        <p className="line-clamp-2 text-sm text-white/60">{service.description}</p>
        <span className="mt-4 text-sm font-semibold text-white group-hover:underline">
          Learn more →
        </span>
      </div>
    </Link>
  );
}
