import React from "react";
import Navbar from "./Navbar";
import ProfileCard from "./ProfileCard";
import Footer from "./Footer";
import CursorBackground from "./CursorBackground";

export default function PortfolioShell({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="relative min-h-screen w-full theme-bg flex flex-col items-center justify-start pt-[100px] md:pt-[120px] lg:pt-[160px] overflow-x-clip transition-colors duration-300">
      {/* Subtle Ambient Glow Orbs to accentuate Glassmorphism in both Dark & Light mode */}
      <div
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
        aria-hidden="true"
      >
        <div className="absolute top-[-10%] left-[8%] w-[420px] h-[420px] rounded-full bg-[#f46c38]/[0.14] blur-[130px]" />
        <div className="absolute top-[28%] right-[10%] w-[380px] h-[380px] rounded-full bg-[#c5ff41]/[0.12] blur-[140px]" />
        <div className="absolute bottom-[10%] left-[25%] w-[460px] h-[460px] rounded-full bg-[#f46c38]/[0.09] blur-[150px]" />
      </div>

      {/* Interactive Background Cursor Animation */}
      <CursorBackground />

      <Navbar />

      {/* Main Content Wrapper */}
      <div className="relative z-10 w-full flex flex-row items-center justify-center">
        <div className="w-full max-w-[1140px] flex flex-col lg:flex-row items-start justify-start gap-[40px] lg:gap-[50px] xl:gap-[100px] px-[20px] md:px-[30px] lg:px-[40px] xl:px-0">
          {/* Left Sticky Profile Card */}
          <aside className="w-full lg:w-[344px] lg:sticky lg:top-[40px] z-10 flex flex-col items-center shrink-0 animate-appear">
            <ProfileCard />
          </aside>

          {/* Right Scrolling Sections */}
          <main className="w-full flex-1 flex flex-col items-center justify-center min-w-0 animate-appear-delay-1">
            {children}
          </main>
        </div>
      </div>

      <Footer />
    </div>
  );
}
