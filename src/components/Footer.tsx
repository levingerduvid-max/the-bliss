import Link from "next/link";
import { Instagram, Youtube, Facebook, Music2, MapPin, Mail, Phone } from "lucide-react";
import { NewsletterForm } from "@/components/NewsletterForm";
import { createClient } from "@/lib/supabase/server";
import type { SponsorRow } from "@/lib/supabase/types";

const columns = [
  {
    title: "Explore",
    links: [
      { href: "/about", label: "About Us" },
      { href: "/services", label: "Services" },
      { href: "/events", label: "Events" },
      { href: "/competitions", label: "Competitions" },
    ],
  },
  {
    title: "Connect",
    links: [
      { href: "/podcast", label: "The Bliss Podcast" },
      { href: "/gallery", label: "Gallery" },
      { href: "/contact", label: "Contact" },
      { href: "/contact#volunteer", label: "Volunteer" },
    ],
  },
];

export async function Footer() {
  const supabase = await createClient();
  const { data: sponsorRows } = await supabase
    .from("sponsors")
    .select("*")
    .order("display_order", { ascending: true });
  const sponsors = ((sponsorRows as SponsorRow[] | null) ?? []).map((s) => s.name);

  return (
    <footer className="relative border-t border-line bg-charcoal">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <Link href="/" className="font-display text-2xl tracking-wide text-white">
              THE <span className="text-gradient">BLISS</span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/60">
              Albuquerque&apos;s premier creative community center — a place to learn, compete,
              create, work out, perform, and belong.
            </p>
            <div className="mt-6 flex gap-3">
              {[Instagram, Youtube, Facebook, Music2].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  aria-label="Social media link"
                  className="focus-ring flex h-10 w-10 items-center justify-center rounded-full border border-line text-white/70 transition-colors hover:border-blue hover:text-blue"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h3 className="mb-4 text-sm font-semibold uppercase tracking-widest text-white/40">
                {col.title}
              </h3>
              <ul className="space-y-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="focus-ring text-sm text-white/70 transition-colors hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-widest text-white/40">
              Stay in the loop
            </h3>
            <NewsletterForm compact />
            <ul className="mt-6 space-y-3 text-sm text-white/60">
              <li className="flex items-center gap-2">
                <MapPin size={16} className="text-blue" /> 1234 Central Ave SW, Albuquerque, NM
              </li>
              <li className="flex items-center gap-2">
                <Phone size={16} className="text-blue" /> (505) 555-0198
              </li>
              <li className="flex items-center gap-2">
                <Mail size={16} className="text-blue" /> hello@thebliss.com
              </li>
            </ul>
          </div>
        </div>

        {sponsors.length > 0 && (
          <div className="mt-14 border-t border-line pt-8">
            <p className="mb-6 text-center text-xs uppercase tracking-[0.3em] text-white/30">
              Backed by the community
            </p>
            <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4 text-white/40">
              {sponsors.map((s) => (
                <span key={s} className="text-sm font-medium tracking-wide">
                  {s}
                </span>
              ))}
            </div>
          </div>
        )}

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-line pt-8 text-xs text-white/40 sm:flex-row">
          <p>&copy; {new Date().getFullYear()} The Bliss. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/contact" className="hover:text-white/70">
              Privacy
            </Link>
            <Link href="/contact" className="hover:text-white/70">
              Terms
            </Link>
            <Link href="/admin" className="hover:text-white/70">
              Admin
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
