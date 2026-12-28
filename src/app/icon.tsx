import { ImageResponse } from "next/og";
import { getImageFonts } from "@/lib/image-fonts";
import { site } from "@/lib/site";

export function generateImageMetadata() {
  return [
    { id: "32", size: { width: 32, height: 32 }, contentType: "image/png", alt: site.name },
    { id: "192", size: { width: 192, height: 192 }, contentType: "image/png", alt: site.name },
    { id: "512", size: { width: 512, height: 512 }, contentType: "image/png", alt: site.name },
  ];
}

export default async function Icon({ id }: { id: Promise<string> }) {
  const size = Number(await id);
  return new ImageResponse(
    <div
      style={{
        alignItems: "center",
        background: "#151412",
        borderRadius: Math.round(size * 0.22),
        color: "#e7e4de",
        display: "flex",
        fontFamily: "Newsreader",
        fontSize: Math.round(size * 0.66),
        fontWeight: 500,
        height: "100%",
        justifyContent: "center",
        // Cap letters leave empty descender space in the line box; shift to visually centre.
        paddingTop: Math.round(size * 0.07),
        width: "100%",
      }}
    >
      {site.name.charAt(0).toUpperCase()}
    </div>,
    { width: size, height: size, fonts: await getImageFonts() },
  );
}
