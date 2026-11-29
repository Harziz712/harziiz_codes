"use client";

import { StylishBadge, Arrow } from "./Badge";
import { Reveal } from "../motion/Reveal";
import BlurText from "../motion/BlurText";

type Props = {
  badge: string;
  title: string;
  muted: string;
  subtitle?: string;
  align?: "center" | "left";
  arrow?: boolean;
  children?: React.ReactNode;
};

/** Badge + two-tone heading + subtitle, used at the top of every section. */
export default function SectionHeader({
  badge,
  title,
  muted,
  subtitle,
  align = "center",
  arrow = false,
  children,
}: Props) {
  const center = align === "center";
  return (
    <div className={`mb-12 flex flex-col gap-5 ${center ? "items-center text-center" : "items-start text-left"}`}>
      <Reveal blur={false} y={12}>
        <StylishBadge>{badge}</StylishBadge>
      </Reveal>
      <h2 className="text-4xl md:text-5xl font-bold tracking-tight flex items-center flex-wrap">
        <BlurText text={title} className="text-white mr-3" />
        <BlurText text={muted} className="text-neutral-500" delay={0.15} />
        {arrow && <Arrow />}
      </h2>
      {subtitle && (
        <Reveal delay={0.2} y={12}>
          <p className={`text-neutral-400 text-sm md:text-base max-w-xl ${center ? "mx-auto" : ""}`}>{subtitle}</p>
        </Reveal>
      )}
      {children}
    </div>
  );
}
