import React from "react";
import PortfolioShell from "@/components/PortfolioShell";
import BlogSection from "@/components/BlogSection";
import ContactSection from "@/components/ContactSection";

export default function BlogPage() {
  return (
    <PortfolioShell>
      <div className="w-full [&>section:first-child]:pt-0">
        <BlogSection />
        <ContactSection />
      </div>
    </PortfolioShell>
  );
}
