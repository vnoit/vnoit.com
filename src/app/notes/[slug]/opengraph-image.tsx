import { ImageResponse } from "next/og";
import { notFound } from "next/navigation";
import { SocialImage } from "@/components/social-image";
import { getEntries, getEntry } from "@/lib/content";
import { getImageFonts } from "@/lib/image-fonts";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export async function generateImageMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const note = await getEntry("notes", slug);
  return note ? [{ id: slug, alt: note.title, size, contentType }] : [];
}

export default async function OpenGraphImage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const note = await getEntry("notes", slug);
  if (!note) notFound();

  return new ImageResponse(<SocialImage title={note.title} description={note.description} />, {
    ...size,
    fonts: await getImageFonts(),
  });
}

export async function generateStaticParams() {
  const notes = await getEntries("notes");
  return notes.map(({ slug }) => ({ slug }));
}
