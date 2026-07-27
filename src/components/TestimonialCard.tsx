import Image from "next/image";
import { Quote } from "lucide-react";
import type { Testimonial } from "@/data/testimonials";

export function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <div className="grain-card flex h-full flex-col gap-5 rounded-2xl border border-line p-7">
      <Quote className="text-purple" size={28} />
      <p className="flex-1 text-base leading-relaxed text-white/80">
        &ldquo;{testimonial.quote}&rdquo;
      </p>
      <div className="flex items-center gap-3">
        <div className="relative h-11 w-11 overflow-hidden rounded-full">
          <Image src={testimonial.avatar} alt={testimonial.name} fill className="object-cover" />
        </div>
        <div>
          <p className="text-sm font-semibold text-white">{testimonial.name}</p>
          <p className="text-xs text-white/50">{testimonial.role}</p>
        </div>
      </div>
    </div>
  );
}
