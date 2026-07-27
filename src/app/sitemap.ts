import type { MetadataRoute } from "next";
import { createClient } from "@/lib/supabase/server";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = "https://www.thebliss.com";
  const supabase = await createClient();

  const [{ data: services }, { data: events }] = await Promise.all([
    supabase.from("services").select("slug"),
    supabase.from("events").select("slug"),
  ]);

  const staticRoutes = [
    "",
    "/about",
    "/services",
    "/events",
    "/competitions",
    "/podcast",
    "/gallery",
    "/contact",
  ].map((path) => ({
    url: `${base}${path}`,
    lastModified: new Date(),
  }));

  const serviceRoutes = (services ?? []).map((s) => ({
    url: `${base}/services/${s.slug}`,
    lastModified: new Date(),
  }));

  const eventRoutes = (events ?? []).map((e) => ({
    url: `${base}/events/${e.slug}`,
    lastModified: new Date(),
  }));

  return [...staticRoutes, ...serviceRoutes, ...eventRoutes];
}
