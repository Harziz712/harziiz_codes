"use client";

import SectionHeader from "./ui/SectionHeader";
import ScrollStack from "./ui/ScrollStack";

const WhyChooseMe = () => (
  <section className="bg-black text-white px-4 pt-20 pb-32 md:px-8 lg:px-20 border-b border-b-neutral-800">
    <SectionHeader
      badge="Why choose me"
      title="Why me as your"
      muted="Tech Partner"
      subtitle="What you get when you work with me, and what you avoid."
    />
    <ScrollStack />
  </section>
);

export default WhyChooseMe;
