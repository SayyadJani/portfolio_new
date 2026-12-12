import React from "react";
import Link from "next/link";
import PortfolioShell from "@/components/PortfolioShell";
import { blogPosts } from "@/components/BlogSection";
import ContactSection from "@/components/ContactSection";

export function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post =
    blogPosts.find((p) => p.slug === slug) ?? blogPosts[0];

  return (
    <PortfolioShell>
      <article className="glass-card p-[24px] md:p-[32px] rounded-[16px] flex flex-col items-start justify-start gap-[24px] w-full">
        <Link
          href="/blog"
          className="inline-flex items-center gap-[8px] font-poppins text-[14px] theme-muted hover:text-[#f46c38] transition-colors"
        >
          <span>←</span> Back to Thoughts
        </Link>

        <div className="flex flex-row items-center justify-between w-full theme-muted font-poppins text-[14px]">
          <span>{post.date}</span>
          <span>{post.readTime}</span>
        </div>

        <h1 className="font-poppins font-bold text-[32px] md:text-[46px] leading-[1.15] theme-text">
          {post.title}
        </h1>

        <div className="flex flex-col gap-[20px] font-poppins text-[16px] leading-[1.6] theme-muted">
          <p>{post.excerpt}</p>
          <p>
            Good design is about solving problems and creating intuitive pathways
            for users. By focusing on typography, clear hierarchy, and smooth
            micro-interactions, designers and developers can craft web
            experiences that leave a lasting impression.
          </p>
        </div>
      </article>

      <ContactSection />
    </PortfolioShell>
  );
}
