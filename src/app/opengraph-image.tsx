import { ImageResponse } from "next/og";
import { HOME_DESCRIPTION } from "@/lib/site";

export const alt = "parth — based in ahmedabad, building for the world.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// The built-in og font has no heavy weight, so load Inter (the site's font),
// subset to the text drawn. If Google Fonts can't be reached, fall back to the
// built-in font.
async function loadInter(weight: number, text: string): Promise<ArrayBuffer | null> {
  try {
    const css = await (
      await fetch(
        `https://fonts.googleapis.com/css2?family=Inter:wght@${weight}&text=${encodeURIComponent(text)}`
      )
    ).text();
    const url = css.match(/src: url\((.+?)\) format\('(?:opentype|truetype)'\)/)?.[1];
    if (!url) return null;
    const res = await fetch(url);
    return res.ok ? await res.arrayBuffer() : null;
  } catch {
    return null;
  }
}

export default async function OpengraphImage() {
  const [heavy, regular] = await Promise.all([
    loadInter(800, "parth"),
    loadInter(400, HOME_DESCRIPTION),
  ]);
  const fonts = heavy && regular;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
          background: "#ffffff",
          padding: "80px 96px",
        }}
      >
        <div
          style={{
            fontSize: 160,
            fontFamily: fonts ? "Inter" : undefined,
            fontWeight: 800,
            color: "#000000",
            letterSpacing: "-0.04em",
            lineHeight: 1,
          }}
        >
          parth
        </div>
        <div
          style={{
            fontSize: 40,
            fontFamily: fonts ? "Inter" : undefined,
            fontWeight: 400,
            color: "#737373",
            marginTop: 28,
          }}
        >
          {HOME_DESCRIPTION}
        </div>
      </div>
    ),
    {
      ...size,
      fonts: fonts
        ? [
            { name: "Inter", data: heavy, weight: 800, style: "normal" },
            { name: "Inter", data: regular, weight: 400, style: "normal" },
          ]
        : undefined,
    }
  );
}
