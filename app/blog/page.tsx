import type { Metadata } from "next";
import { blogPosts } from "../../lib/data";
import BlogFilter from "../../components/blog-filter";
import { BlogParallaxWrapper } from "../../components/blog-parallax-wrapper";

export const metadata: Metadata = {
  title: "Journal",
  description:
    "Market insights, roasting techniques, and farmer stories from the world of Indonesian specialty coffee.",
};

const categories = [
  "All",
  ...Array.from(new Set(blogPosts.map((p) => p.category))),
];

export default function BlogPage() {
  return (
    <BlogParallaxWrapper>
      <div className="pt-18">
        <div className="mx-auto max-w-7xl px-6 py-12">
          <BlogFilter categories={categories} />
        </div>
      </div>
    </BlogParallaxWrapper>
  );
}
