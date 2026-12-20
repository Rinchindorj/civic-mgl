import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Civic MGL — Цахим үйлчилгээний нэгдсэн систем",
    short_name: "Civic MGL",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#224193",
    theme_color: "#F3F7FC",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
