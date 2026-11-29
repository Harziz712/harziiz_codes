import Image from "next/image";
import { BadgeSlide } from "./Badge";
import { MARQUEE_BOTTOM, MARQUEE_TOP } from "@/lib/data";

/*
 * Marquees run on pure CSS keyframes (translate3d), so they're composited on the GPU
 * and never stutter when the main thread is busy. They pause on hover and stop for
 * users with reduced motion (see globals.css).
 */

const IMAGES = ["/slideimg1.webp", "/slideimg2.webp", "/slideimg3.webp", "/zeez.webp"];

const EdgeFade = () => (
  <>
    <div className="pointer-events-none absolute inset-y-0 left-0 w-16 md:w-24 bg-gradient-to-r from-neutral-900 to-transparent z-10" />
    <div className="pointer-events-none absolute inset-y-0 right-0 w-16 md:w-24 bg-gradient-to-l from-neutral-900 to-transparent z-10" />
  </>
);

export default function InfiniteCarousel() {
  return (
    <div className="marquee relative overflow-hidden w-full h-full min-h-[180px] row-span-2 rounded-xl">
      <EdgeFade />
      <div className="flex w-max h-full gap-3 pr-3 animate-marquee" style={{ ["--marquee-duration" as string]: "35s" }}>
        {[...IMAGES, ...IMAGES].map((src, index) => (
          <div key={index} className="relative w-[250px] md:w-[300px] h-full min-h-[180px] rounded-xl overflow-hidden shrink-0">
            <Image
              src={src}
              alt=""
              aria-hidden={index >= IMAGES.length}
              fill
              sizes="300px"
              className="object-cover opacity-80"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export function CarouselBadgeGroup() {
  return (
    <div className="relative space-y-3 overflow-hidden">
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-black to-transparent z-10" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-black to-transparent z-10" />

      <div className="marquee overflow-hidden w-full">
        <div className="flex gap-3 w-max animate-marquee pr-3" style={{ ["--marquee-duration" as string]: "40s" }}>
          {[...MARQUEE_TOP, ...MARQUEE_TOP].map((text, i) => (
            <BadgeSlide key={`t-${i}`}>{text}</BadgeSlide>
          ))}
        </div>
      </div>
      <div className="marquee overflow-hidden w-full">
        <div className="flex gap-3 w-max animate-marquee-reverse pr-3" style={{ ["--marquee-duration" as string]: "40s" }}>
          {[...MARQUEE_BOTTOM, ...MARQUEE_BOTTOM].map((text, i) => (
            <BadgeSlide key={`b-${i}`}>{text}</BadgeSlide>
          ))}
        </div>
      </div>
    </div>
  );
}
