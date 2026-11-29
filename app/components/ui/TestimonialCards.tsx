import Image from "next/image";
import { Star } from "lucide-react";
import type { Testimonial } from "@/lib/data";

const initials = (name: string) =>
  name
    .split(/\s+/)
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

export default function TestimonialCard({ name, company, message, avatar, rating }: Testimonial) {
  return (
    <figure className="bg-neutral-950 border border-neutral-800 hover:border-neutral-600 transition-colors text-white rounded-2xl p-6 w-full shadow-lg">
      <div className="flex items-center gap-4">
        {avatar ? (
          <Image src={avatar} alt={name} width={52} height={52} className="rounded-xl object-cover" />
        ) : (
          <div
            aria-hidden
            className="h-[52px] w-[52px] shrink-0 rounded-xl bg-gradient-to-br from-neutral-700 to-neutral-900 border border-neutral-700 flex items-center justify-center font-semibold text-neutral-200"
          >
            {initials(name)}
          </div>
        )}
        <figcaption>
          <p className="text-lg font-semibold">{name}</p>
          <p className="text-sm text-neutral-400">{company}</p>
        </figcaption>
      </div>

      <div className="my-4 border-t border-neutral-800" />

      <div className="flex items-center gap-1 text-yellow-400 text-sm mb-3" aria-label={`Rated ${rating} out of 5`}>
        <span className="mr-1">{rating.toFixed(1)}</span>
        {Array.from({ length: 5 }).map((_, i) => (
          <Star key={i} size={14} fill="currentColor" stroke="none" className={i < Math.round(rating) ? "" : "opacity-30"} />
        ))}
      </div>

      <blockquote className="text-sm text-neutral-300 leading-relaxed">“{message}”</blockquote>
    </figure>
  );
}
