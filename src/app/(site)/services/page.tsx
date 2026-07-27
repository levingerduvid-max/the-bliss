import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/Section";
import { Reveal } from "@/components/Reveal";
import { ServiceCard } from "@/components/ServiceCard";
import { createClient } from "@/lib/supabase/server";
import { mapService } from "@/lib/mappers";
import type { ServiceRow } from "@/lib/supabase/types";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Music studio, basketball court, art studio, dance classes, weight lifting, and mental health resources — all at The Bliss.",
};

export const revalidate = 0;

export default async function ServicesPage() {
  const supabase = await createClient();
  const { data: rows } = await supabase
    .from("services")
    .select("*")
    .order("display_order", { ascending: true });

  const services = ((rows as ServiceRow[] | null) ?? []).map(mapService);

  return (
    <>
      <PageHero
        eyebrow="What We Offer"
        title="Six Ways to Belong"
        description="Every service at The Bliss is built around the same idea: give people a space to grow, express themselves, and connect with others doing the same."
      />

      <Section>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <Reveal key={service.slug} delay={i * 0.08}>
              <ServiceCard service={service} />
            </Reveal>
          ))}
          {services.length === 0 && (
            <p className="col-span-full text-center text-white/40">No services published yet.</p>
          )}
        </div>
      </Section>
    </>
  );
}
