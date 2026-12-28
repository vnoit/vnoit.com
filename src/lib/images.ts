import type { StaticImageData } from "next/image";

/**
 * Every image under `public/images/`, imported statically so Next.js knows its dimensions
 * (and generates a blur placeholder) without touching the filesystem at runtime.
 */
const images = import.meta.glob("/public/images/**/*.{png,jpg,jpeg,gif,webp,avif,svg}", {
  eager: true,
  import: "default",
}) as Record<string, StaticImageData>;

/** Looks up a Markdown image path like `/images/photo.jpg` (query/hash ignored). */
export function getLocalImage(src: string): StaticImageData | undefined {
  if (!src.startsWith("/images/")) return undefined;
  return images[`/public${decodeURI(src.split(/[?#]/)[0])}`];
}
