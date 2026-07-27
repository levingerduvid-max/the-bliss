import type { Metadata } from "next";
import Image from "next/image";
import { HeartHandshake, Sparkles, Target, Users2 } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/Section";
import { Reveal } from "@/components/Reveal";
import { Button } from "@/components/Button";
import { StatCounter } from "@/components/StatCounter";
import { communityStats } from "@/data/stats";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Why The Bliss exists: our mission, our vision, and our commitment to Albuquerque's youth and mental health.",
};

const pillars = [
  {
    icon: Target,
    title: "Our Mission",
    body: "To create a positive environment where people can express themselves, improve their skills, compete, build friendships, and improve their mental health.",
  },
  {
    icon: Sparkles,
    title: "Our Vision",
    body: "A city where every young person has somewhere exciting to belong — instead of sitting at home, getting into trouble, or struggling alone.",
  },
  {
    icon: Users2,
    title: "Our Community",
    body: "A growing family of athletes, artists, musicians, dancers, and mentors who show up for each other on and off the court.",
  },
  {
    icon: HeartHandshake,
    title: "Our Commitment",
    body: "Real investment in Albuquerque's youth — through scholarships, mentorship, and a space that takes mental health as seriously as physical health.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About The Bliss"
        title="Something New for Albuquerque"
        description="We're not a gym. We're not a nonprofit rec center. We're building the city's premier creative community center — a place to learn, compete, create, work out, perform, and connect."
      />

      <Section eyebrow="Why We Exist" title="Who We Are">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <Reveal direction="right">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-line">
              <Image
                src="https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?auto=format&fit=crop&w=1200&q=80"
                alt="Community members gathered at The Bliss"
                fill
                className="object-cover"
              />
            </div>
          </Reveal>
          <Reveal direction="left" className="space-y-5 text-white/70">
            <p className="text-lg">
              The Bliss started with a simple observation: Albuquerque didn&apos;t have a place
              where young people could show up every day and find basketball, music, art, dance,
              fitness, and real community — all under one roof, all built around them.
            </p>
            <p>
              So we built one. Not a government facility. Not a generic gym. A space with the
              energy of a Nike campaign and the heart of your favorite corner court — somewhere
              that feels premium, welcoming, and unmistakably ours.
            </p>
            <p>
              We believe creativity, sport, and community aren&apos;t separate from mental
              health — they&apos;re one of the most powerful tools for it. Every class, every
              tournament, every open mic night is also a chance to build confidence, process
              stress, and feel like you belong somewhere.
            </p>
            <Button href="/contact" className="mt-2">
              Get Involved
            </Button>
          </Reveal>
        </div>
      </Section>

      <Section
        eyebrow="What We Stand For"
        title="Mission, Vision & Values"
        className="bg-charcoal"
      >
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((pillar, i) => (
            <Reveal key={pillar.title} delay={i * 0.08}>
              <div className="grain-card h-full rounded-2xl border border-line p-7">
                <pillar.icon className="text-blue" size={28} />
                <h3 className="mt-5 font-display text-xl text-white">{pillar.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/60">{pillar.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section
        eyebrow="New Energy"
        title="Bringing Something Different to Albuquerque"
        description="We're building an experience that blends the intensity of elite sport, the freedom of a creative collective, and the warmth of a neighborhood you actually know."
      >
        <div className="grid grid-cols-1 gap-8 text-white/70 lg:grid-cols-3">
          <Reveal>
            <h3 className="font-display text-lg text-white">A Home Court, Reimagined</h3>
            <p className="mt-3 text-sm leading-relaxed">
              Our basketball court hosts everything from open gym to championship tournaments —
              with the production value of a real event, every time.
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <h3 className="font-display text-lg text-white">A Studio for Every Voice</h3>
            <p className="mt-3 text-sm leading-relaxed">
              From first-time rappers to seasoned podcasters, Echo Studio gives Albuquerque
              creators a professional space to record without leaving the neighborhood.
            </p>
          </Reveal>
          <Reveal delay={0.16}>
            <h3 className="font-display text-lg text-white">A Space That Listens</h3>
            <p className="mt-3 text-sm leading-relaxed">
              Mental health support isn&apos;t an afterthought here — it&apos;s built into how we
              program everything, from support circles to the way our coaches check in.
            </p>
          </Reveal>
        </div>
      </Section>

      <Section className="border-y border-line bg-charcoal">
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
          {communityStats.map((stat, i) => (
            <Reveal key={stat.label} delay={i * 0.08}>
              <StatCounter value={stat.value} suffix={stat.suffix} label={stat.label} />
            </Reveal>
          ))}
        </div>
      </Section>

      <Section className="text-center">
        <Reveal className="mx-auto max-w-2xl">
          <h2 className="font-display text-3xl uppercase text-white sm:text-4xl">
            Come See It For Yourself
          </h2>
          <p className="mt-4 text-white/60">
            The best way to understand The Bliss is to walk through the door. Come to an event,
            take a class, or just stop by.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button href="/events">See Upcoming Events</Button>
            <Button href="/contact" variant="outline">
              Contact Us
            </Button>
          </div>
        </Reveal>
      </Section>
    </>
  );
}
