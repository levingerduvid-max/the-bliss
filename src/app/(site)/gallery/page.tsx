import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/Section";
import { GalleryBrowser } from "@/components/GalleryBrowser";
import { createClient } from "@/lib/supabase/server";
import { mapGalleryItem } from "@/lib/mappers";
import type { GalleryItemRow } from "@/lib/supabase/types";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Photos and community highlights from events, basketball, music, art, and dance at The Bliss.",
};

export const revalidate = 0;

export default async function GalleryPage() {
  const supabase = await createClient();
  const { data: rows } = await supabase
    .from("gallery_items")
    .select("*")
    .order("created_at", { ascending: false });

  const galleryItems = ((rows as GalleryItemRow[] | null) ?? []).map(mapGalleryItem);

  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title="Moments From The Bliss"
        description="Photos and highlights from our events, classes, and everyday community moments."
      />
      <Section>
        <GalleryBrowser items={galleryItems} />
      </Section>
    </>
  );
}
