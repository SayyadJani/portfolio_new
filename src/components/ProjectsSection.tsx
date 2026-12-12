import React from "react";

const projects = [
  {
    title: "ApplyWizz – Portfolio & Resume Automation System",
    category: "Full Stack SaaS Application",
    techStack: [
      "Next.js",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "Prisma ORM",
      "Redis",
      "Docker",
      "GitHub Actions",
    ],
    overview:
      "ApplyWizz is a full-stack SaaS automation platform designed to dynamically generate professional portfolios and resumes at scale. It simplifies content generation and delivery through an automated workflow and structured user-data management.",
    contributions: [
      {
        heading: "Full-Stack SaaS Development",
        detail:
          "Developed a scalable application using Next.js, Node.js, and Express.js to dynamically generate portfolios and resumes. Optimized the content generation and delivery workflow, reducing processing time by approximately 50%.",
      },
      {
        heading: "Backend API & Database Architecture",
        detail:
          "Designed and implemented RESTful APIs with PostgreSQL and Prisma ORM to manage structured user information and automate content generation. Optimized database queries and processing workflows, reducing manual processing time by 60%.",
      },
      {
        heading: "Performance Optimization with Redis",
        detail:
          "Integrated Redis caching to reduce repeated database operations and improve application responsiveness. Achieved approximately 40% improvement in API response time under peak load.",
      },
      {
        heading: "Containerization & CI/CD",
        detail:
          "Containerized application services using Docker to maintain consistent development and production environments. Used GitHub Actions for CI/CD automation to support a more reliable deployment workflow.",
      },
    ],
    image: "/images/najmai.jpeg",
    githubUrl: "#github-placeholder-applywizz",
    liveDemoUrl: "#livedemo-placeholder-applywizz",
  },
  {
    title: "NUMU – DSA & Aptitude Practice Platform",
    category: "Full Stack EdTech / Coding Platform",
    techStack: ["React.js", "Next.js", "Express.js", "MongoDB"],
    overview:
      "NUMU is a full-stack coding and aptitude practice platform designed to help students improve their programming and problem-solving skills. It provides a structured collection of coding challenges, real-time code execution, automated evaluation, and competitive performance tracking.",
    contributions: [
      {
        heading: "Full-Stack Platform Development",
        detail:
          "Built a full-stack learning platform using React.js, Next.js, Express.js, and MongoDB. Developed the application to support more than 100 active users and provide access to over 250 curated coding problems.",
      },
      {
        heading: "Online Code Execution & Evaluation",
        detail:
          "Integrated real-time code execution and automated test-case evaluation to assess student submissions. Enabled learners to execute solutions and validate their programming logic against coding problem test cases.",
      },
      {
        heading: "Dynamic Leaderboard & Ranking System",
        detail:
          "Designed a dynamic leaderboard and ranking system using MongoDB to track student performance and competitive rankings. Created a competitive learning environment that encourages students to consistently practice and improve.",
      },
      {
        heading: "Admin Dashboard & Question Management",
        detail:
          "Developed an administrative dashboard to manage more than 250 coding questions, monitor user progress, and control platform content. Streamlined content management and reduced question update effort by approximately 40%.",
      },
    ],
    image: "/images/damas.png",
    githubUrl: "#github-placeholder-numu",
    liveDemoUrl: "#livedemo-placeholder-numu",
  },
  {
    title: "FlatMate – Roommate & Rental Finder",
    category: "Full Stack Web Application",
    techStack: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "JWT",
      "Nodemailer",
    ],
    overview:
      "FlatMate is a full-stack rental listing platform designed to simplify the process of finding rental properties and connecting property owners with potential tenants. It provides property discovery, search and filtering capabilities, secure user authentication, and automated email notifications.",
    contributions: [
      {
        heading: "Full-Stack Application Development",
        detail:
          "Built a rental listing platform using React.js, Node.js, Express.js, and MongoDB. Developed property listing and discovery features to simplify interactions between property owners and potential tenants.",
      },
      {
        heading: "Dynamic Search & Filtering",
        detail:
          "Implemented real-time property search and filtering functionality to help users discover relevant rental listings efficiently. Reduced manual communication delays by approximately 40% through improved listing discovery and platform workflows.",
      },
      {
        heading: "Secure Authentication & REST APIs",
        detail:
          "Implemented JWT-based authentication and RESTful APIs using Express.js to manage user profiles, property listings, and owner-to-tenant interactions. Established secure access and structured backend communication.",
      },
      {
        heading: "Automated Email Notifications",
        detail:
          "Integrated Nodemailer to automatically notify property owners when users show interest in their listings. Improved communication between property owners and prospective tenants through timely email notifications.",
      },
    ],
    image: "/images/majd.png",
    githubUrl: "#github-placeholder-flatmate",
    liveDemoUrl: "#livedemo-placeholder-flatmate",
  },
];

export default function ProjectsSection() {
  return (
    <section
      id="projects"
      className="flex flex-col items-center lg:items-start justify-center gap-[20px] w-full pt-[80px] md:pt-[90px] lg:pt-[120px]"
    >
      {/* Section Heading */}
      <div className="w-full">
        <h2 className="font-poppins font-bold text-[42px] md:text-[74px] lg:text-[90px] leading-[1.0] text-center lg:text-left theme-text uppercase">
          RECENT
          <br />
          <span className="theme-faded">PROJECTS</span>
        </h2>
      </div>

      {/* Projects List */}
      <div className="flex flex-col items-start justify-start gap-[20px] w-full">
        {projects.map((project) => (
          <div
            key={project.title}
            className="glass-card group relative flex flex-col items-start justify-between gap-[20px] w-full px-[16px] md:px-[24px] py-[24px] rounded-[16px] transition-all duration-300"
          >
            {/* Top-Right Arrow Icon (-45deg) */}
            <div className="hidden md:flex absolute top-[28px] right-[20px] group-hover:top-[20px] group-hover:right-[12px] w-[20px] h-[20px] -rotate-45 text-[#f46c38] transition-all duration-300 z-10">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M15 5l-1.41 1.41L18.17 11H2v2h16.17l-4.59 4.59L15 19l7-7-7-7z" />
              </svg>
            </div>

            {/* Header Row: Thumbnail + Title, Category & Tech Stack */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-start gap-[16px] md:gap-[20px] w-full pr-0 md:pr-[28px]">
              <div className="relative w-[90px] h-[93px] md:w-[130px] md:h-[135px] rounded-[8px] overflow-hidden shrink-0 border border-white/15">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover object-center rounded-[8px] block group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              <div className="flex flex-col items-start justify-center gap-[8px] flex-1">
                <span className="font-poppins font-medium text-[13px] text-[#f46c38] uppercase tracking-wider">
                  {project.category}
                </span>
                <h3 className="font-poppins font-semibold text-[18px] md:text-[22px] lg:text-[24px] leading-[1.2] theme-text group-hover:text-[#f46c38] transition-colors">
                  {project.title}
                </h3>

                {/* Technology Stack Badges */}
                <div className="flex flex-wrap gap-[6px] pt-[4px]">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-[10px] py-[3px] rounded-[6px] text-[12px] font-poppins font-medium bg-[#f46c38]/15 text-[#f46c38] border border-[#f46c38]/30"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Project Overview */}
            <p className="font-poppins font-normal text-[15px] md:text-[16px] leading-[1.5] theme-muted">
              {project.overview}
            </p>

            {/* Key Contributions (4 Detailed Points) */}
            <div className="flex flex-col gap-[12px] w-full">
              {project.contributions.map((item) => (
                <div
                  key={item.heading}
                  className="flex flex-col gap-[2px] pl-[12px] border-l-2 border-[#f46c38]/50"
                >
                  <h4 className="font-poppins font-semibold text-[14px] md:text-[15px] theme-text">
                    {item.heading}
                  </h4>
                  <p className="font-poppins font-normal text-[14px] leading-[1.45] theme-muted">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>

            {/* Action Buttons: GitHub & Live Demo (Clearly marked placeholders) */}
            <div className="flex flex-wrap items-center gap-[12px] pt-[4px]">
              <a
                href={project.githubUrl}
                title="GitHub Repository URL Placeholder"
                className="inline-flex items-center gap-[8px] px-[14px] py-[8px] rounded-[8px] font-poppins font-medium text-[13px] theme-text glass-input hover:border-[#f46c38] transition-colors"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
                </svg>
                <span>GitHub (Placeholder)</span>
              </a>

              <a
                href={project.liveDemoUrl}
                title="Live Demo URL Placeholder"
                className="inline-flex items-center gap-[8px] px-[14px] py-[8px] rounded-[8px] font-poppins font-medium text-[13px] text-white glass-orange hover:brightness-110 transition-all"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                  <polyline points="15 3 21 3 21 9" />
                  <line x1="10" y1="14" x2="21" y2="3" />
                </svg>
                <span>Live Demo (Placeholder)</span>
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
