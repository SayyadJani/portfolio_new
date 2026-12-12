import React from "react";
import PortfolioShell from "@/components/PortfolioShell";
import ExperienceSection from "@/components/ExperienceSection";
import ContactSection from "@/components/ContactSection";

export default function ExperiencePage() {
  return (
    <PortfolioShell>
      <div className="w-full [&>section:first-child]:pt-0">
        <ExperienceSection />
        <ContactSection />
      </div>
    </PortfolioShell>
  );
}
