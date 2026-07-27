import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/Section";
import { Reveal } from "@/components/Reveal";
import { Button } from "@/components/Button";
import { ServiceCard } from "@/components/ServiceCard";
import { createClient } from "@/lib/supabase/server";
import { mapService } from "@/lib/mappers";
import { accentClasses } from "@/lib/accent";
import type { ServiceRow } from "@/lib/supabase/types";

export const revalidate = 0;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const supabase = await createClient();
  const { data: row } = await supabase.from("services").select("*").eq("slug", slug).single();
  if (!row) return {};
  const service = mapService(row as ServiceRow);
  return { title: service.name, description: service.description };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const supabase = await createClient();

  const [{ data: row }, { data: otherRows }] = await Promise.all([
    supabase.from("services").select("*").eq("slug", slug).single(),
    supabase.from("services").select("*").neq("slug", slug).order("display_order").limit(3),
  ]);

  if (!row) notFound();

  const service = mapService(row as ServiceRow);
  const otherServices = ((otherRows as ServiceRow[] | null) ?? []).map(mapService);
  const accent = accentClasses[service.color];
  const Icon = service.icon;

  return (
    <>
      <PageHero eyebrow="Services" title={service.name} description={service.tagline}>
        <div className="mt-8 flex flex-wrap gap-4">
          <Button href="/contact">{service.ctaLabel}</Button>
          <Button href="/services" variant="outline">
            All Services
          </Button>
        </div>
      </PageHero>

      <Section>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <Reveal direction="right">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-line">
              <Image src={service.image} alt={service.name} fill className="object-cover" />
              <div
                className={`absolute left-5 top-5 flex h-14 w-14 items-center justify-center rounded-xl border ${accent.border} ${accent.bgSoft} backdrop-blur`}
              >
                <Icon size={26} className={accent.text} />
              </div>
            </div>
          </Reveal>
          <Reveal direction="left">
            <p className="text-lg leading-relaxed text-white/70">{service.description}</p>
            <ul className="mt-8 space-y-4">
              {service.offerings.map((offering) => (
                <li key={offering} className="flex items-center gap-3 text-white/80">
                  <span
                    className={`flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full ${accent.bgSoft}`}
                  >
                    <Check size={14} className={accent.text} />
                  </span>
                  {offering}
                </li>
              ))}
            </ul>
            <Button href="/contact" className="mt-10">
              {service.ctaLabel}
            </Button>
          </Reveal>
        </div>
      </Section>

      {otherServices.length > 0 && (
        <Section eyebrow="Keep Exploring" title="Other Ways to Get Involved" className="bg-charcoal">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {otherServices.map((s, i) => (
              <Reveal key={s.slug} delay={i * 0.08}>
                <ServiceCard service={s} />
              </Reveal>
            ))}
          </div>
        </Section>
      )}
    </>
  );
}
