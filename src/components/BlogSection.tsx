import React from "react";
import Link from "next/link";

export const blogPosts = [
  {
    slug: "dsa-problem-solving",
    title: "Solved 200+ Data Structures and Algorithms Problems",
    excerpt:
      "Solved 200+ Data Structures and Algorithms problems covering arrays, strings, hashing, two pointers, sliding window, stacks, queues, trees, graphs, recursion, and dynamic programming.",
    date: "DSA & Problem Solving",
    readTime: "200+ Solved",
  },
  {
    slug: "technical-mentorship-sessions",
    title: "Conducted Sessions on DSA and Web Development",
    excerpt:
      "Conducted hands-on sessions on Data Structures and Algorithms and full-stack Web Development for students, focusing on problem-solving, debugging, time/space complexity analysis, and clean coding practices.",
    date: "Mentorship & Teaching",
    readTime: "Tech Mentor",
  },
  {
    slug: "webathon-hackathon",
    title: "Participated in Webathon (Web Hackathon)",
    excerpt:
      "Participated in Webathon (Web Hackathon), collaborating with a team to design, develop, and deliver functional web solutions under time constraints.",
    date: "Hackathon",
    readTime: "Team Collaboration",
  },
  {
    slug: "databases-and-backend-workshops",
    title: "Attended Workshops on Databases and Backend Development",
    excerpt:
      "Attended specialized technical workshops on relational and NoSQL databases, REST API design, and scalable backend development architectures.",
    date: "Professional Development",
    readTime: "Backend & DBs",
  },
];

export default function BlogSection() {
  return (
    <section
      id="thoughts"
      className="flex flex-col items-center lg:items-start justify-center gap-[20px] w-full pt-[80px] md:pt-[90px] lg:pt-[120px]"
    >
      {/* Section Heading */}
      <div className="w-full">
        <h2 className="font-poppins font-bold text-[42px] md:text-[74px] lg:text-[90px] leading-[1.0] text-center lg:text-left theme-text uppercase">
          ACHIEVEMENTS &amp;
          <br />
          <span className="theme-faded">ACTIVITIES</span>
        </h2>
      </div>

      {/* Achievements List */}
      <div className="flex flex-col items-start justify-start gap-[12px] w-full">
        {blogPosts.map((post) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}`}
            className="glass-card group relative flex flex-col items-start justify-start gap-[16px] w-full px-[16px] md:px-[24px] py-[20px] md:py-[26px] rounded-[16px] transition-all duration-300 cursor-pointer"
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

            {/* Details */}
            <div className="flex flex-col items-start justify-start gap-[10px] w-full max-w-[540px]">
              <h3 className="font-poppins font-semibold text-[18px] md:text-[20px] lg:text-[24px] leading-[1.2] theme-text group-hover:text-[#f46c38] transition-colors">
                {post.title}
              </h3>
              <p className="font-poppins font-normal text-[15px] md:text-[16px] leading-[1.45] theme-muted">
                {post.excerpt}
              </p>
            </div>

            {/* Meta Row */}
            <div className="flex flex-row items-center justify-between w-full">
              <p className="font-poppins font-medium text-[14px] leading-[1.1] text-[#f46c38]">
                {post.date}
              </p>
              <p className="font-poppins font-normal text-[14px] leading-[1.1] theme-muted">
                {post.readTime}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
