import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SITE_PAGES, getPageBySlug } from "@/data/pagesData";
import SubpageShell from "@/components/SubpageShell";
import SubpageContent from "@/components/SubpageContent";

export function generateStaticParams() {
  return SITE_PAGES.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = getPageBySlug(slug);
  if (!page) return {};

  return {
    title: page.seoTitle,
    description: page.seoDescription,
    alternates: {
      canonical: `https://skyexchnew1.com/${page.slug}/`,
    },
    openGraph: {
      title: page.seoTitle,
      description: page.seoDescription,
      url: `https://skyexchnew1.com/${page.slug}/`,
      siteName: "Sky Exchange",
      type: "website",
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
  if (!page) {
    notFound();
  }

  return (
    <SubpageShell>
      <SubpageContent page={page} />
    </SubpageShell>
  );
}

