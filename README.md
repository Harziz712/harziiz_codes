# Harziiz · Portfolio

Personal portfolio of **Akanbi AbdulAzeez (Harziiz)**, a Lagos-based software engineer working across web (Next.js/React), mobile (React Native), DevOps (AWS) and automation.

**Live:** https://harziiz-codes.vercel.app

![Portfolio preview](public/zeez.webp)

## Stack

- **Next.js 15** (App Router) + **TypeScript**
- **Tailwind CSS v4**
- **Framer Motion** for animation, **Lenis** for smooth scrolling
- Components inspired by [React Bits](https://reactbits.dev) (BlurText, RotatingText, CircularText, SpotlightCard, TiltedCard, ScrollStack)
- Geist + Great Vibes fonts, self-hosted (no render-blocking CDN requests)

## Features

- Intro preloader that shows once per session
- Smooth scrolling with gliding anchor links and an active-section navbar highlight
- Scroll-triggered reveals, parallax hero, sticky stacking cards, count-up stats
- 3D tilt project cards on desktop, tap-to-open details on mobile
- Custom cursor on mouse devices only
- Respects `prefers-reduced-motion`
- Optimised media: WebP images via `next/image`, ~1.2 MB hero video with an instant poster
- Open Graph / Twitter cards for nice link previews

## Getting started

```bash
pnpm install
pnpm dev        # http://localhost:3000
pnpm build && pnpm start
```

## Editing content

All text, links, projects, testimonials, stats, FAQs and experience live in **`lib/data.ts`**. Update that file instead of editing components.

## Structure

```
app/
  layout.tsx            fonts, metadata, preloader, cursor, smooth scroll
  page.tsx              section order
  components/
    motion/             reusable animation primitives (Reveal, BlurText, SpotlightCard, Magnetic, CountUp, SmoothScroll)
    ui/                 smaller building blocks (cards, badges, marquee, dialog...)
    *.tsx               page sections
lib/data.ts             site content
public/                 images, video, CV
```
