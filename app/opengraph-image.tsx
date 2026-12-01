import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
export const dynamic = "force-static";

export const alt = "The Camera: God Mode, the multicam pro camera app for iPhone";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const icon = `data:image/png;base64,${(await readFile(join(process.cwd(), "public/app-icon.png"))).toString("base64")}`;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", gap: 64, padding: 80, background: "#0d0b09", color: "#efe7da" }}>
        <img src={icon} width={340} height={340} style={{ borderRadius: 76 }} alt="" />
        <div style={{ display: "flex", flexDirection: "column" }}>
          <span style={{ fontSize: 26, letterSpacing: 6, textTransform: "uppercase", opacity: 0.6 }}>For iPhone</span>
          <span style={{ fontSize: 120, fontWeight: 900, lineHeight: 0.9, letterSpacing: -3, textTransform: "uppercase", marginTop: 20 }}>The Camera</span>
          <span style={{ fontSize: 120, fontWeight: 900, lineHeight: 0.9, letterSpacing: -3, textTransform: "uppercase", color: "#ff453a" }}>God Mode</span>
          <span style={{ fontSize: 30, marginTop: 32, opacity: 0.8 }}>Multicam · Full manual · 54 LUTs</span>
        </div>
      </div>
    ),
    size,
  );
}
