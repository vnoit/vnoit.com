import { ImageResponse } from "next/og";
import { notFound } from "next/navigation";
import { SocialImage } from "@/components/social-image";
import { getEntries, getEntry } from "@/lib/content";
import { getImageFonts } from "@/lib/image-fonts";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export async function generateImageMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getEntry("posts", slug);
  return post ? [{ id: slug, alt: post.title, size, contentType }] : [];
}

export default async function OpenGraphImage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getEntry("posts", slug);
  if (!post) notFound();

  return new ImageResponse(<SocialImage title={post.title} description={post.description} />, {
    ...size,
    fonts: await getImageFonts(),
  });
}

export async function generateStaticParams() {
  const posts = await getEntries("posts");
  return posts.map(({ slug }) => ({ slug }));
}
