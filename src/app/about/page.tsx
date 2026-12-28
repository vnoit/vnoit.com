import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/page-header";
import { Prose } from "@/components/prose";
import { getPage } from "@/lib/content";
import { renderMDX } from "@/lib/mdx";

export async function generateMetadata(): Promise<Metadata> {
  const page = await getPage("about");
  return {
    title: page?.title ?? "About",
    description: page?.description,
    alternates: { canonical: "/about" },
  };
}

export default async function AboutPage() {
  const page = await getPage("about");
  if (!page) notFound();

  const content = await renderMDX(page.body);

  return (
    <div>
      <PageHeader title={page.title} description={page.description} />
      <Prose>{content}</Prose>
    </div>
  );
}
