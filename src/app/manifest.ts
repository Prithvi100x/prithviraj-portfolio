import type { MetadataRoute } from "next";
import { site } from "@/content/site";
export const dynamic = "force-static";
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.name + " · " + site.role,
    short_name: site.name,
    start_url: "/",
    display: "standalone",
    background_color: "#10121c",
    theme_color: "#10121c",
    icons: [192, 512].map((n) => ({
      src: "/icon-" + n + ".png",
      sizes: n + "x" + n,
      type: "image/png",
    })),
  };
}
