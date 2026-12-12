import React from "react";
import PortfolioShell from "@/components/PortfolioShell";
import ProjectsSection from "@/components/ProjectsSection";
import ContactSection from "@/components/ContactSection";

export default function ProjectsPage() {
  return (
    <PortfolioShell>
      <div className="w-full [&>section:first-child]:pt-0">
        <ProjectsSection />
        <ContactSection />
      </div>
    </PortfolioShell>
  );
}
