import React from "react";
import PortfolioShell from "@/components/PortfolioShell";
import HeroSection from "@/components/HeroSection";
import ProjectsSection from "@/components/ProjectsSection";
import ExperienceSection from "@/components/ExperienceSection";
import ToolsSection from "@/components/ToolsSection";
import BlogSection from "@/components/BlogSection";
import ContactSection from "@/components/ContactSection";

export default function HomePage() {
  return (
    <PortfolioShell>
      <HeroSection />
      <ProjectsSection />
      <ExperienceSection />
      <ToolsSection />
      <BlogSection />
      <ContactSection />
    </PortfolioShell>
  );
}
