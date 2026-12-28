import { ImageResponse } from "next/og";
import { getImageFonts } from "@/lib/image-fonts";
import { site } from "@/lib/site";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default async function AppleIcon() {
  return new ImageResponse(
    <div
      style={{
        alignItems: "center",
        background: "#151412",
        borderRadius: 38,
        color: "#e7e4de",
        display: "flex",
        fontFamily: "Newsreader",
        fontSize: 118,
        fontWeight: 500,
        height: "100%",
        justifyContent: "center",
        paddingTop: 13,
        width: "100%",
      }}
    >
      {site.name.charAt(0).toUpperCase()}
    </div>,
    { ...size, fonts: await getImageFonts() },
  );
}
