import React from "react";
import Link from "next/link";

export default function HeroSection() {
  return (
    <section className="flex flex-col items-center lg:items-start justify-center gap-[50px] w-full">
      {/* Main Title & Intro Paragraph */}
      <div className="flex flex-col items-center lg:items-start justify-center gap-[16px] w-full">
        <h1 className="font-poppins font-bold text-[48px] md:text-[78px] lg:text-[86px] xl:text-[98px] leading-[1.0] tracking-[0em] text-center lg:text-left theme-text uppercase w-full">
          FULL STACK{" "}
          <span className="theme-faded block sm:inline">
            DEVELOPER
          </span>
        </h1>

        <p className="font-poppins font-semibold text-[15px] lg:text-[17px] leading-[1.4] text-[#f46c38] text-center lg:text-left">
          Full Stack Developer | Backend Developer | MERN Stack Developer
        </p>

        <div className="flex flex-col gap-[12px] font-poppins font-normal text-[15px] lg:text-[16px] leading-[1.55] theme-muted text-center lg:text-left max-w-[680px]">
          <p>
            Hi, I&apos;m Sayyad Jani Pasha, a Full Stack Developer passionate
            about building scalable web applications, efficient backend systems,
            and automation-driven digital solutions.
          </p>
          <p>
            I specialize in developing modern web applications using React.js,
            Next.js, Node.js, Express.js, PostgreSQL, and MongoDB. I enjoy
            solving complex engineering problems, designing REST APIs,
            optimizing application performance, and building reliable systems
            that solve real-world challenges.
          </p>
          <p>
            With hands-on experience in full-stack development, backend
            optimization, Docker, and CI/CD pipelines, I focus on writing clean,
            maintainable code and delivering practical software solutions.
          </p>
          <p>
            Currently, I work as a Tech Mentor at Suntek Corp, helping students
            strengthen their Data Structures and Algorithms and full-stack
            development skills.
          </p>
        </div>
      </div>

      {/* Verified Statistics / Highlights Row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-[16px] md:gap-[20px] w-full">
        {/* Stat 1 */}
        <div className="glass-card px-[16px] py-[14px] rounded-[14px] flex flex-col items-center lg:items-start">
          <p className="font-poppins font-semibold text-[38px] md:text-[46px] lg:text-[52px] leading-[1.2] tracking-[-0.01em] theme-text">
            200+
          </p>
          <p className="font-poppins font-normal text-[12px] md:text-[13px] leading-[1.25] tracking-[-0.01em] theme-muted uppercase">
            DSA PROBLEMS
          </p>
          <p className="font-poppins font-normal text-[12px] md:text-[13px] leading-[1.25] tracking-[-0.01em] theme-muted uppercase">
            SOLVED
          </p>
        </div>

        {/* Stat 2 */}
        <div className="glass-card px-[16px] py-[14px] rounded-[14px] flex flex-col items-center lg:items-start">
          <p className="font-poppins font-semibold text-[38px] md:text-[46px] lg:text-[52px] leading-[1.2] tracking-[-0.01em] theme-text">
            100+
          </p>
          <p className="font-poppins font-normal text-[12px] md:text-[13px] leading-[1.25] tracking-[-0.01em] theme-muted uppercase">
            ACTIVE USERS
          </p>
          <p className="font-poppins font-normal text-[12px] md:text-[13px] leading-[1.25] tracking-[-0.01em] theme-muted uppercase">
            ON NUMU
          </p>
        </div>

        {/* Stat 3 */}
        <div className="glass-card px-[16px] py-[14px] rounded-[14px] flex flex-col items-center lg:items-start">
          <p className="font-poppins font-semibold text-[38px] md:text-[46px] lg:text-[52px] leading-[1.2] tracking-[-0.01em] theme-text">
            250+
          </p>
          <p className="font-poppins font-normal text-[12px] md:text-[13px] leading-[1.25] tracking-[-0.01em] theme-muted uppercase">
            CODING PROBLEMS
          </p>
          <p className="font-poppins font-normal text-[12px] md:text-[13px] leading-[1.25] tracking-[-0.01em] theme-muted uppercase">
            ON NUMU
          </p>
        </div>

        {/* Stat 4 */}
        <div className="glass-card px-[16px] py-[14px] rounded-[14px] flex flex-col items-center lg:items-start">
          <p className="font-poppins font-semibold text-[38px] md:text-[46px] lg:text-[52px] leading-[1.2] tracking-[-0.01em] theme-text">
            3
          </p>
          <p className="font-poppins font-normal text-[12px] md:text-[13px] leading-[1.25] tracking-[-0.01em] theme-muted uppercase">
            FEATURED
          </p>
          <p className="font-poppins font-normal text-[12px] md:text-[13px] leading-[1.25] tracking-[-0.01em] theme-muted uppercase">
            PROJECTS
          </p>
        </div>
      </div>

      {/* Feature Cards Row */}
      <div className="flex flex-col md:flex-row items-center justify-start gap-[20px] xl:gap-[30px] w-full md:h-[260px] xl:h-[240px]">
        {/* Left Orange Glass Card */}
        <div className="glass-orange relative flex flex-col items-start justify-start gap-[24px] w-full max-w-[350px] md:max-w-none md:w-[260px] xl:w-[300px] h-[220px] md:h-full rounded-[10px] pt-[40px] px-[20px] pb-[22px] overflow-hidden shrink-0">
          {/* Layer Icon */}
          <div className="w-[38px] h-[38px] text-white relative z-10 shrink-0">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="w-full h-full"
            >
              <polygon points="12 2 2 7 12 12 22 7 12 2" />
              <polyline points="2 17 12 22 22 17" />
              <polyline points="2 12 12 17 22 12" />
            </svg>
          </div>

          {/* Background Decorative Wave Lines */}
          <div
            className="absolute top-[-57px] left-[-58px] right-[-58px] h-[251px] flex items-center justify-center pointer-events-none"
            aria-hidden="true"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 388 155"
              className="w-[388px] h-[155px] shrink-0"
            >
              <path
                d="M 400.825 526.501 C 359.981 521.61 275.061 502.161 262.145 463.503 C 249.228 424.845 64.622 467.64 -26.068 493.869 L -1.845 151.05 C 71.348 136.783 216.884 99.23 213.496 63.159 C 209.26 18.069 245.759 11.716 307.691 18.653 C 369.624 25.591 361.774 9.523 393.416 2.626"
                fill="transparent"
                strokeWidth="5"
                stroke="rgba(202,89,46,0.4)"
                strokeMiterlimit="10"
              />
            </svg>
          </div>
          <div
            className="absolute bottom-[-1px] left-[-54px] right-[-34px] h-[155px] flex items-center justify-center pointer-events-none"
            aria-hidden="true"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 388 155"
              className="w-[388px] h-[155px] shrink-0"
            >
              <path
                d="M 400.825 526.501 C 359.981 521.61 275.061 502.161 262.145 463.503 C 249.228 424.845 64.622 467.64 -26.068 493.869 L -1.845 151.05 C 71.348 136.783 216.884 99.23 213.496 63.159 C 209.26 18.069 245.759 11.716 307.691 18.653 C 369.624 25.591 361.774 9.523 393.416 2.626"
                fill="transparent"
                strokeWidth="5"
                stroke="rgba(202, 89, 46, 0.4)"
                strokeMiterlimit="10"
              />
            </svg>
          </div>

          {/* Card Text & Arrow Button */}
          <div className="flex flex-col flex-1 w-full items-end justify-between relative z-10">
            <div className="w-full">
              <p className="font-poppins text-[20px] xl:text-[22px] font-medium leading-[1.15] text-left text-white uppercase">
                REST APIS, BACKEND SYSTEMS, DOCKER &amp; CI/CD
              </p>
            </div>
            <Link
              href="/experience"
              aria-label="View Experience"
              className="group flex items-center justify-center w-[32px] h-[32px] rounded-[6px] border border-white/80 bg-white/10 backdrop-blur-md hover:bg-white text-white hover:text-[#f46c38] transition-colors shrink-0"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M15 5l-1.41 1.41L18.17 11H2v2h16.17l-4.59 4.59L15 19l7-7-7-7z" />
              </svg>
            </Link>
          </div>
        </div>

        {/* Right Lime Green Glass Card */}
        <div className="glass-lime relative flex flex-col flex-1 items-start justify-start gap-[24px] w-full max-w-[350px] md:max-w-none h-[220px] md:h-full rounded-[10px] pt-[40px] px-[20px] pb-[22px] overflow-hidden">
          {/* Background Decorative Zigzag Lines */}
          <div
            className="absolute top-[-60px] right-[-36px] w-[422px] h-[284px] flex items-center justify-center pointer-events-none"
            aria-hidden="true"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 422 284"
              className="w-[422px] h-[284px] shrink-0"
            >
              <path
                d="M 33.026 0.557 L 4.893 135.318 L 98.467 61.255 L 128.435 164.831 L 227.513 61.255 L 250.754 164.831 L 310.078 107.475 L 328.426 247.247 L 426.893 107.475 L 433.62 254.486 L 472.762 292.353"
                fill="transparent"
                strokeWidth="5"
                stroke="rgba(108,227,182,0.5)"
                strokeMiterlimit="10"
              />
            </svg>
          </div>
          <div
            className="absolute bottom-[-52px] left-[-3px] w-[329px] h-[146px] flex items-center justify-center rotate-[4deg] pointer-events-none"
            aria-hidden="true"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 422 284"
              className="w-[422px] h-[284px] shrink-0"
            >
              <path
                d="M 33.026 0.557 L 4.893 135.318 L 98.467 61.255 L 128.435 164.831 L 227.513 61.255 L 250.754 164.831 L 310.078 107.475 L 328.426 247.247 L 426.893 107.475 L 433.62 254.486 L 472.762 292.353"
                fill="transparent"
                strokeWidth="5"
                stroke="rgba(108,227,182,0.5)"
                strokeMiterlimit="10"
              />
            </svg>
          </div>

          {/* Layout Icon */}
          <div className="w-[38px] h-[38px] text-[#151312] relative z-10 shrink-0">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="w-full h-full"
            >
              <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
              <line x1="3" y1="9" x2="21" y2="9" />
              <line x1="9" y1="21" x2="9" y2="9" />
            </svg>
          </div>

          {/* Card Text & Arrow Button */}
          <div className="flex flex-col flex-1 w-full items-end justify-between relative z-10">
            <div className="w-full">
              <p className="font-poppins text-[20px] xl:text-[22px] font-medium leading-[1.15] text-left text-[#151312] uppercase">
                REACT.JS, NEXT.JS, NODE.JS, POSTGRESQL, MONGODB
              </p>
            </div>
            <Link
              href="/projects"
              aria-label="View Projects"
              className="group flex items-center justify-center w-[32px] h-[32px] rounded-[6px] border border-[#151312] bg-black/5 backdrop-blur-md hover:bg-[#151312] text-[#151312] hover:text-white transition-colors shrink-0"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M15 5l-1.41 1.41L18.17 11H2v2h16.17l-4.59 4.59L15 19l7-7-7-7z" />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
