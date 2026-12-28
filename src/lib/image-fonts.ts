import { cacheLife } from "next/cache";

// Social images and icons are rasterised by satori, which needs static TrueType files;
// next/font only ships variable woff2. Google serves TTF when the user agent isn't a browser.
const FONT_CSS_URL =
  "https://fonts.googleapis.com/css2?family=Newsreader:wght@500&family=Geist:wght@400";

const FONT_FACE = /font-family: '([^']+)';[^}]*?font-weight: (\d+);[^}]*?url\((https:[^)]+\.ttf)\)/g;

export type ImageFont = {
  name: string;
  data: ArrayBuffer;
  weight: 400 | 500;
  style: "normal";
};

/**
 * Newsreader (headings) and Geist (everything else) for `ImageResponse`, matching the site.
 * Resolves to `undefined` when the fonts can't be fetched so `ImageResponse` falls back to
 * its built-in font instead of failing the build.
 */
export async function getImageFonts(): Promise<ImageFont[] | undefined> {
  "use cache";
  cacheLife("max");
  try {
    const css = await fetch(FONT_CSS_URL, { headers: { "User-Agent": "node" } }).then((res) =>
      res.text(),
    );
    const fonts = await Promise.all(
      [...css.matchAll(FONT_FACE)].map(async ([, name, weight, url]) => ({
        name,
        data: await fetch(url).then((res) => res.arrayBuffer()),
        weight: Number(weight) as ImageFont["weight"],
        style: "normal" as const,
      })),
    );
    return fonts.length > 0 ? fonts : undefined;
  } catch {
    return undefined;
  }
}
