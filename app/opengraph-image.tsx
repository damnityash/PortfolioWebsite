import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { portfolio as p } from "@/lib/portfolio";
import { siteTitle } from "@/lib/site";

export const alt = siteTitle;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** The card shown when the site link is shared. */
export default async function OpenGraphImage() {
  const photo = await readFile(join(process.cwd(), "public/yash-kulkarni.png"), "base64");

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          gap: 64,
          padding: 80,
          background: "#f7f8fb",
          color: "#12308c",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`data:image/png;base64,${photo}`} width={360} height={360} alt="" />
        <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
          <div style={{ fontSize: 76, lineHeight: 1.1 }}>{p.name}</div>
          <div style={{ fontSize: 38, marginTop: 24, color: "#1f4fe0" }}>{p.role}</div>
          <div style={{ fontSize: 30, marginTop: 8, color: "#4f628f" }}>{p.location}</div>
        </div>
      </div>
    ),
    size,
  );
}
