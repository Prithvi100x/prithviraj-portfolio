import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { site } from "@/content/site";
export const dynamic = "force-static";
const size = { width: 1200, height: 630 };
export async function GET() {
  const data = await readFile(process.cwd() + "/src/fonts/Regular.ttf");
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        height: "100%",
        width: "100%",
        justifyContent: "center",
        backgroundColor: "#10121c",
        color: "#fff5e9",
        padding: 80,
        backgroundImage:
          "linear-gradient(to right,#30272a 1px,transparent 1px),linear-gradient(to bottom,#30272a 1px,transparent 1px)",
        backgroundSize: "100px 90px",
      }}
    >
      <div style={{ color: "#ffab79", fontSize: 34 }}>
        {site.title.toUpperCase()}
      </div>
      <div
        style={{
          display: "flex",
          fontFamily: "Instrument",
          fontSize: 224,
          letterSpacing: -5,
        }}
      >
        {site.name}
        <span style={{ color: "#ffab79" }}>.</span>
      </div>
      <div style={{ fontSize: 48 }}>{site.role}</div>
    </div>,
    { ...size, fonts: [{ data, name: "Instrument", weight: 400 }] },
  );
}
