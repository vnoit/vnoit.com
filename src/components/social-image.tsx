import { site } from "@/lib/site";

// Dark-theme tokens from globals.css; satori can't read CSS variables.
const colors = { bg: "#151412", fg: "#e7e4de", muted: "#9b968e" };

export function SocialImage({ title, description }: { title: string; description?: string }) {
  return (
    <div
      style={{
        alignItems: "flex-start",
        background: colors.bg,
        color: colors.fg,
        display: "flex",
        flexDirection: "column",
        height: "100%",
        justifyContent: "space-between",
        padding: 72,
        width: "100%",
      }}
    >
      <div style={{ fontFamily: "Newsreader", fontSize: 34, fontWeight: 500, letterSpacing: -0.5 }}>
        {site.name}
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
        <div
          style={{
            fontFamily: "Newsreader",
            fontSize: 72,
            fontWeight: 500,
            letterSpacing: -1.5,
            lineHeight: 1.1,
          }}
        >
          {title}
        </div>
        {description ? (
          <div style={{ color: colors.muted, fontFamily: "Geist", fontSize: 30, lineHeight: 1.35 }}>
            {description}
          </div>
        ) : null}
      </div>
      <div style={{ color: colors.muted, fontFamily: "Geist", fontSize: 22 }}>
        {site.url.replace(/^https?:\/\//, "")}
      </div>
    </div>
  );
}
