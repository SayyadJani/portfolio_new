import React from "react";

const skillCategories = [
  {
    name: "Programming Languages",
    skills: ["JavaScript", "Java", "Python"],
    icon: (
      <svg
        width="26"
        height="26"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#f46c38"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
      </svg>
    ),
  },
  {
    name: "Frontend Development",
    skills: ["HTML", "CSS", "Tailwind CSS", "React.js", "Next.js"],
    icon: (
      <svg
        width="26"
        height="26"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#f46c38"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
        <line x1="3" y1="9" x2="21" y2="9" />
        <line x1="9" y1="21" x2="9" y2="9" />
      </svg>
    ),
  },
  {
    name: "Backend Development",
    skills: ["Node.js", "Express.js", "RESTful APIs"],
    icon: (
      <svg
        width="26"
        height="26"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#f46c38"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="2" y="2" width="20" height="8" rx="2" ry="2" />
        <rect x="2" y="14" width="20" height="8" rx="2" ry="2" />
        <line x1="6" y1="6" x2="6.01" y2="6" />
        <line x1="6" y1="18" x2="6.01" y2="18" />
      </svg>
    ),
  },
  {
    name: "Databases & ORM",
    skills: ["SQL", "PostgreSQL", "MongoDB", "Prisma ORM", "Redis"],
    icon: (
      <svg
        width="26"
        height="26"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#f46c38"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <ellipse cx="12" cy="5" rx="9" ry="3" />
        <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" />
        <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
      </svg>
    ),
  },
  {
    name: "Cloud & DevOps",
    skills: [
      "AWS EC2",
      "AWS S3",
      "Docker",
      "GitHub Actions",
      "CI/CD Pipelines",
    ],
    icon: (
      <svg
        width="26"
        height="26"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#f46c38"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z" />
      </svg>
    ),
  },
  {
    name: "Testing & Tools",
    skills: ["Jest", "Postman", "Git", "GitHub"],
    icon: (
      <svg
        width="26"
        height="26"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#f46c38"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
      </svg>
    ),
  },
  {
    name: "Core Computer Science",
    skills: [
      "Data Structures and Algorithms",
      "Object-Oriented Programming",
      "Database Management Systems",
      "Operating Systems",
      "System Design Basics",
    ],
    icon: (
      <svg
        width="26"
        height="26"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#f46c38"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="4" y="4" width="16" height="16" rx="2" ry="2" />
        <rect x="9" y="9" width="6" height="6" />
        <line x1="9" y1="1" x2="9" y2="4" />
        <line x1="15" y1="1" x2="15" y2="4" />
        <line x1="9" y1="20" x2="9" y2="23" />
        <line x1="15" y1="20" x2="15" y2="23" />
        <line x1="20" y1="9" x2="23" y2="9" />
        <line x1="20" y1="14" x2="23" y2="14" />
        <line x1="1" y1="9" x2="4" y2="9" />
        <line x1="1" y1="14" x2="4" y2="14" />
      </svg>
    ),
  },
];

export default function ToolsSection() {
  return (
    <section
      id="tools"
      className="flex flex-col items-center lg:items-start justify-center gap-[20px] w-full pt-[80px] md:pt-[90px] lg:pt-[120px]"
    >
      {/* Section Heading */}
      <div className="w-full">
        <h2 className="font-poppins font-bold text-[42px] md:text-[74px] lg:text-[90px] leading-[1.0] text-center lg:text-left theme-text uppercase">
          TECHNICAL
          <br />
          <span className="theme-faded">SKILLS</span>
        </h2>
      </div>

      {/* Skills Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-[12px] w-full">
        {skillCategories.map((category) => (
          <div
            key={category.name}
            className="glass-card group flex flex-row items-start justify-start gap-[16px] w-full p-[16px] rounded-[12px] transition-all duration-300"
          >
            {/* Category Icon */}
            <div className="relative w-[54px] h-[54px] rounded-[8px] overflow-hidden shrink-0 bg-white/90 backdrop-blur-md border border-white/40 flex items-center justify-center shadow-sm">
              {category.icon}
            </div>

            {/* Category Name & Technology Badges */}
            <div className="flex flex-col items-start justify-center gap-[8px] flex-1">
              <h3 className="font-poppins font-semibold text-[18px] md:text-[20px] leading-[1.2] theme-text group-hover:text-[#f46c38] transition-colors">
                {category.name}
              </h3>
              <div className="flex flex-wrap gap-[6px]">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-[9px] py-[3px] rounded-[6px] font-poppins font-normal text-[12px] md:text-[13px] leading-[1.3] theme-muted bg-current/[0.06] border border-current/10"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
