import type { Metadata } from "next";
import { MapPin, Phone, Mail, Clock, Instagram, Youtube, Facebook, Music2 } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/Section";
import { Reveal } from "@/components/Reveal";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with The Bliss about competitions, classes, volunteering, or partnerships.",
};

const infoWays = [
  {
    title: "Competitions",
    body: "Want to register a team or a solo act for an upcoming tournament or showcase? Tell us the event and we'll send you the bracket details.",
  },
  {
    title: "Classes",
    body: "Looking to enroll in dance, fitness, or a studio session? Let us know your schedule and skill level and we'll match you with the right class.",
  },
  {
    title: "Volunteering",
    body: "We're always looking for coaches, mentors, and event-day volunteers. Reach out and we'll follow up with current openings.",
  },
  {
    title: "Partnerships",
    body: "Interested in sponsoring an event or partnering on a community initiative? We'd love to hear your idea.",
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Get In Touch"
        title="Let's Build Something Together"
        description="Whether you want to compete, take a class, volunteer, or partner with us — this is the place to start."
      />

      <Section>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1fr]">
          <Reveal direction="right">
            <ContactForm />
          </Reveal>

          <Reveal direction="left" className="space-y-6">
            <div className="grain-card space-y-5 rounded-2xl border border-line p-7">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 text-blue" size={20} />
                <div>
                  <p className="text-sm font-semibold text-white">Address</p>
                  <p className="text-sm text-white/60">1234 Central Ave SW, Albuquerque, NM 87105</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 text-blue" size={20} />
                <div>
                  <p className="text-sm font-semibold text-white">Phone</p>
                  <p className="text-sm text-white/60">(505) 555-0198</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 text-blue" size={20} />
                <div>
                  <p className="text-sm font-semibold text-white">Email</p>
                  <p className="text-sm text-white/60">hello@thebliss.com</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 text-blue" size={20} />
                <div>
                  <p className="text-sm font-semibold text-white">Hours</p>
                  <p className="text-sm text-white/60">Mon–Fri 9am–10pm &middot; Sat–Sun 10am–11pm</p>
                </div>
              </div>
              <div className="flex gap-3 pt-2">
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

            <div className="overflow-hidden rounded-2xl border border-line">
              <iframe
                title="The Bliss location map"
                src="https://www.google.com/maps?q=Albuquerque,NM&output=embed"
                className="h-72 w-full grayscale invert-[0.9]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>
        </div>
      </Section>

      <Section
        id="volunteer"
        eyebrow="How To Get Involved"
        title="Competitions, Classes, Volunteering & Partnerships"
        className="bg-charcoal"
      >
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {infoWays.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.08}>
              <div className="grain-card h-full rounded-2xl border border-line p-7">
                <h3 className="font-display text-lg text-white">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/60">{item.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>
    </>
  );
}
