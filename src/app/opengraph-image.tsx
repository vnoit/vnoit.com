import { ImageResponse } from "next/og";
import { SocialImage } from "@/components/social-image";
import { getImageFonts } from "@/lib/image-fonts";
import { site } from "@/lib/site";

export const alt = site.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  return new ImageResponse(
    <SocialImage title={site.title} description={site.description} />,
    { ...size, fonts: await getImageFonts() },
  );
}
