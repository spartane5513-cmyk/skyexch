import type { MetadataRoute } from "next";
import { SITE_PAGES } from "@/data/pagesData";
import { ALL_BLOG_POSTS } from "@/data/blogPostsData";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-07");

  return [
    {
      url: "https://skyexchnew1.com/",
      lastModified,
      changeFrequency: "daily",
      priority: 1,
    },
    ...SITE_PAGES.map((p) => ({
      url: `https://skyexchnew1.com/${p.slug}/`,
      lastModified,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
    ...ALL_BLOG_POSTS.map((post) => ({
      url: `https://skyexchnew1.com/${post.slug}/`,
      lastModified: new Date(post.date),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
