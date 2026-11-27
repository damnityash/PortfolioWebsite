import type { MetadataRoute } from "next";
import { portfolio as p } from "@/lib/portfolio";
import { siteDescription, siteTitle } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteTitle,
    short_name: p.name,
    description: siteDescription,
    start_url: "/",
    display: "browser",
    background_color: "#f7f8fb",
    theme_color: "#f7f8fb",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
