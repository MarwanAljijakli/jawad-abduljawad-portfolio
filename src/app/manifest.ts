import type { MetadataRoute } from "next";

import { site } from "@/content/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${site.name} — Portfolio`,
    short_name: site.name.split(" ")[0],
    description: "Data, software, security and embedded systems portfolio.",
    start_url: "/",
    display: "standalone",
    background_color: "#f3f1ea",
    theme_color: "#101318",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
