import React from "react";
import PortfolioShell from "@/components/PortfolioShell";
import ToolsSection from "@/components/ToolsSection";
import ContactSection from "@/components/ContactSection";

export default function ToolsPage() {
  return (
    <PortfolioShell>
      <div className="w-full [&>section:first-child]:pt-0">
        <ToolsSection />
        <ContactSection />
      </div>
    </PortfolioShell>
  );
}
