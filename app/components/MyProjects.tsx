"use client";

import SectionHeader from "./ui/SectionHeader";
import CtaButtons from "./ui/CtaButtons";
import { PortfolioGrid } from "./ui/PortfolioGrid";
import { Reveal } from "./motion/Reveal";
import SelectedWork from "./ui/SelectedWork";

const MyProjects = () => (
  <section id="projects" className="bg-black text-white px-4 py-20 md:px-8 lg:px-20 border-b border-b-neutral-800">
    <div className="max-w-7xl mx-auto">
      <div className="md:flex md:items-end md:justify-between gap-8">
        <SectionHeader
          align="left"
          arrow
          badge="My Projects"
          title="Recent"
          muted="Projects"
          subtitle="A showcase of recent work: websites, web applications, mobile apps and more. Hover (or tap) a project for details."
        />
        <Reveal className="mb-12" delay={0.2}>
          <CtaButtons size="sm" />
        </Reveal>
      </div>
      <PortfolioGrid />
      <SelectedWork />
    </div>
  </section>
);

export default MyProjects;
