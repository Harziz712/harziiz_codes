import type { Metadata } from "next";
import { Navbar } from "../components/Navbar";
import Footer from "../components/Footer";
import ProjectsExplorer from "./ProjectsExplorer";

export const metadata: Metadata = {
  title: "All Projects · Akanbi AbdulAzeez (Harziiz)",
  description:
    "Websites, SaaS platforms, AI voice agents and automations built by Akanbi AbdulAzeez (Harziiz), full-stack & AI automation engineer.",
  alternates: { canonical: "/projects" },
  openGraph: {
    title: "All Projects · Harziiz",
    description: "Websites, SaaS platforms, AI agents and automations by Harziiz.",
    url: "/projects",
  },
};

export default function ProjectsPage() {
  return (
    <>
      <Navbar />
      <ProjectsExplorer />
      <Footer />
    </>
  );
}
