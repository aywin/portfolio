import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };

export async function card(title: string, line: string) {
  const font = await readFile(join(process.cwd(), "fonts/Pagella-og.otf"));
  const pts = [40, 90, 60, 120, 150, 110, 170, 130, 90, 140, 180, 150, 120, 170];
  const obs = [70, 60, 95, 100, 175, 140, 140, 165, 60, 120, 215, 130, 150, 160];
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#fdfdfc", color: "#2b3448", padding: 72, fontFamily: "Pagella" }}>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 76, lineHeight: 1.1, display: "flex" }}>{title}</div>
          <div style={{ fontSize: 36, marginTop: 20, color: "#56627a", display: "flex" }}>{line}</div>
        </div>
        <svg width="1056" height="190" viewBox="0 0 1056 230" preserveAspectRatio="none">
          {pts.map((p, i) => <path key={i} d={`M${20 + i * 78} ${230 - p}V${230 - obs[i]}`} stroke="#a94a55" strokeWidth="5" />)}
          <path d={pts.map((p, i) => `${i ? "L" : "M"}${20 + i * 78} ${230 - p}`).join("")} fill="none" stroke="#2b3448" strokeWidth="5" />
        </svg>
      </div>
    ),
    { ...size, fonts: [{ name: "Pagella", data: font }] },
  );
}
