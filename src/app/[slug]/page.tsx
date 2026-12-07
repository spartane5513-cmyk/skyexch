import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SITE_PAGES, getPageBySlug } from "@/data/pagesData";
import { ALL_BLOG_POSTS, getBlogPostBySlug } from "@/data/blogPostsData";
import SubpageShell from "@/components/SubpageShell";
import SubpageContent from "@/components/SubpageContent";

export function generateStaticParams() {
  const pageSlugs = SITE_PAGES.map((p) => ({ slug: p.slug }));
  const postSlugs = ALL_BLOG_POSTS.map((p) => ({ slug: p.slug }));
  return [...pageSlugs, ...postSlugs];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = getPageBySlug(slug);
  const post = page ? undefined : getBlogPostBySlug(slug);
  const item = page || post;
  if (!item) return {};

  return {
    title: item.seoTitle,
    description: item.seoDescription,
    alternates: {
      canonical: `https://skyexchnew1.com/${item.slug}/`,
    },
    openGraph: {
      title: item.seoTitle,
      description: item.seoDescription,
      url: `https://skyexchnew1.com/${item.slug}/`,
      siteName: "Sky Exchange",
      type: post ? "article" : "website",
    },
  };
}

export default async function DynamicSitePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = getPageBySlug(slug);
  const post = page ? undefined : getBlogPostBySlug(slug);

  if (!page && !post) {
    notFound();
  }

  return (
    <SubpageShell>
      <SubpageContent page={page} blogPost={post} />
    </SubpageShell>
  );
}
