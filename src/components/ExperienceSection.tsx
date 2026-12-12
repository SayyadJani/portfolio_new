import React from "react";

const experiences = [
  {
    company: "Suntek Corp",
    position: "Tech Mentor – DSA & MERN",
    period: "September 2026 – Present",
    highlights: [
      "Mentored students in Data Structures and Algorithms, covering arrays, strings, hashing, two pointers, sliding window, stacks, queues, trees, graphs, recursion, and dynamic programming.",
      "Conducted hands-on MERN stack training covering React.js, Node.js, Express.js, MongoDB, REST APIs, authentication, and backend development.",
      "Designed and evaluated coding exercises, mock assessments, and interview-oriented problems to strengthen problem-solving abilities.",
      "Guided students through debugging, code optimization, time and space complexity analysis, and clean coding practices.",
    ],
  },
];

const education = [
  {
    degree: "Bachelor of Technology (B.Tech)",
    institution: "B V Raju Institute of Technology",
    location: "Telangana, India",
    period: "2022 – 2026",
    cgpa: "7.8",
  },
];

export default function ExperienceSection() {
  return (
    <section
      id="experience"
      className="flex flex-col items-center lg:items-start justify-center gap-[20px] w-full pt-[80px] md:pt-[90px] lg:pt-[120px]"
    >
      {/* Section Heading */}
      <div className="w-full">
        <h2 className="font-poppins font-bold text-[42px] md:text-[74px] lg:text-[90px] leading-[1.0] text-center lg:text-left theme-text uppercase">
          PROFESSIONAL
          <br />
          <span className="theme-faded">EXPERIENCE</span>
        </h2>
      </div>

      {/* Work Experience List */}
      <div className="flex flex-col items-start justify-start gap-[16px] w-full">
        {experiences.map((exp) => (
          <div
            key={exp.company}
            className="glass-card group relative flex flex-col items-start justify-start gap-[16px] w-full px-[16px] md:px-[24px] py-[20px] md:py-[24px] rounded-[16px] transition-all duration-300"
          >
            {/* Top-Right Arrow Icon (-45deg) */}
            <div className="hidden md:flex absolute top-[32px] right-[20px] group-hover:top-[24px] group-hover:right-[12px] w-[20px] h-[20px] -rotate-45 text-[#f46c38] transition-all duration-300 z-10">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M15 5l-1.41 1.41L18.17 11H2v2h16.17l-4.59 4.59L15 19l7-7-7-7z" />
              </svg>
            </div>

            {/* Company & Role */}
            <div className="flex flex-col items-start justify-center gap-[4px] w-full">
              <span className="font-poppins font-medium text-[14px] text-[#f46c38] uppercase tracking-wider">
                {exp.position}
              </span>
              <h3 className="font-poppins font-semibold text-[20px] md:text-[24px] lg:text-[26px] leading-[1.2] theme-text group-hover:text-[#f46c38] transition-colors">
                {exp.company}
              </h3>
            </div>

            {/* Bullet Points */}
            <ul className="flex flex-col gap-[10px] w-full list-disc pl-[20px] font-poppins font-normal text-[15px] md:text-[16px] leading-[1.45] theme-muted">
              {exp.highlights.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>

            {/* Date */}
            <div className="flex flex-col items-center justify-center pt-[4px]">
              <p className="font-poppins font-medium text-[15px] leading-[1.1] theme-muted">
                {exp.period}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Education Sub-Section */}
      <div className="w-full pt-[40px]">
        <h2 className="font-poppins font-bold text-[42px] md:text-[74px] lg:text-[90px] leading-[1.0] text-center lg:text-left theme-text uppercase">
          ACADEMIC
          <br />
          <span className="theme-faded">EDUCATION</span>
        </h2>
      </div>

      <div className="flex flex-col items-start justify-start gap-[16px] w-full">
        {education.map((edu) => (
          <div
            key={edu.institution}
            className="glass-card group relative flex flex-col items-start justify-start gap-[14px] w-full px-[16px] md:px-[24px] py-[20px] md:py-[24px] rounded-[16px] transition-all duration-300"
          >
            <div className="flex flex-col items-start justify-center gap-[6px] w-full">
              <span className="font-poppins font-medium text-[14px] text-[#f46c38] uppercase tracking-wider">
                {edu.degree}
              </span>
              <h3 className="font-poppins font-semibold text-[20px] md:text-[24px] lg:text-[26px] leading-[1.2] theme-text group-hover:text-[#f46c38] transition-colors">
                {edu.institution}
              </h3>
              <p className="font-poppins font-normal text-[15px] md:text-[16px] leading-[1.4] theme-muted">
                {edu.location}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-[16px] w-full pt-[4px]">
              <p className="font-poppins font-medium text-[15px] leading-[1.1] theme-muted">
                {edu.period}
              </p>
              <span className="px-[12px] py-[4px] rounded-[8px] font-poppins font-semibold text-[14px] bg-[#f46c38]/15 text-[#f46c38] border border-[#f46c38]/30">
                CGPA: {edu.cgpa}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
