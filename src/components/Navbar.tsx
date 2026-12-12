"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "./ThemeProvider";

const navItems = [
  {
    name: "Home",
    href: "/",
    icon: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        <polyline points="9 22 9 12 15 12 15 22" />
      </svg>
    ),
  },
  {
    name: "Projects",
    href: "/projects",
    icon: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
      </svg>
    ),
  },
  {
    name: "Experience",
    href: "/experience",
    icon: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
        <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
      </svg>
    ),
  },
  {
    name: "Tools",
    href: "/tools",
    icon: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
      </svg>
    ),
  },
  {
    name: "Thoughts",
    href: "/blog",
    icon: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
        <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
      </svg>
    ),
  },
];

export default function Navbar() {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="absolute top-[20px] md:top-[30px] left-1/2 -translate-x-1/2 z-20">
      <nav
        aria-label="Primary Navigation"
        className="glass-nav flex flex-row items-center justify-center gap-[18px] h-[48px] px-[20px] rounded-[16px]"
      >
        {navItems.map((item) => {
          const isCurrent = pathname === item.href;
          return (
            <div
              key={item.name}
              className="relative flex items-center justify-center w-[36px] h-[36px]"
            >
              <Link
                href={item.href}
                aria-current={isCurrent ? "page" : undefined}
                className="group relative flex items-center justify-center w-[30px] h-[30px] rounded-full cursor-pointer theme-text"
              >
                {/* Tooltip Pill */}
                <div className="glass-tooltip pointer-events-none absolute left-1/2 -translate-x-1/2 bottom-0 group-hover:bottom-[-32px] opacity-0 group-hover:opacity-100 transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] flex items-center justify-center px-[10px] py-[4px] rounded-[8px] shadow-lg whitespace-pre z-10">
                  <p className="font-poppins text-[12px] leading-[12px] theme-text font-normal">
                    {item.name}
                  </p>
                </div>

                {/* Icon Container */}
                <div className="flex items-center justify-center p-[4px] rounded-[6px] group-hover:bg-current/10 transition-colors">
                  <div className="w-[20px] h-[20px] flex items-center justify-center theme-text">
                    {item.icon}
                  </div>
                </div>
              </Link>
            </div>
          );
        })}

        {/* Dark / Light Mode Toggle Icon */}
        <div className="relative flex items-center justify-center w-[36px] h-[36px]">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"
            }
            className="group relative flex items-center justify-center w-[30px] h-[30px] rounded-full cursor-pointer theme-text"
          >
            {/* Tooltip Pill */}
            <div className="glass-tooltip pointer-events-none absolute left-1/2 -translate-x-1/2 bottom-0 group-hover:bottom-[-32px] opacity-0 group-hover:opacity-100 transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] flex items-center justify-center px-[10px] py-[4px] rounded-[8px] shadow-lg whitespace-pre z-10">
              <p className="font-poppins text-[12px] leading-[12px] theme-text font-normal">
                {theme === "dark" ? "Light" : "Dark"}
              </p>
            </div>

            {/* Sun / Moon Icon */}
            <div className="flex items-center justify-center p-[4px] rounded-[6px] group-hover:bg-current/10 transition-colors">
              <div className="w-[20px] h-[20px] flex items-center justify-center text-[#f46c38]">
                {theme === "dark" ? (
                  /* Sun Icon */
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <circle cx="12" cy="12" r="5" />
                    <line x1="12" y1="1" x2="12" y2="3" />
                    <line x1="12" y1="21" x2="12" y2="23" />
                    <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
                    <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                    <line x1="1" y1="12" x2="3" y2="12" />
                    <line x1="21" y1="12" x2="23" y2="12" />
                    <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
                    <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
                  </svg>
                ) : (
                  /* Moon Icon */
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                  </svg>
                )}
              </div>
            </div>
          </button>
        </div>
      </nav>
    </div>
  );
}
