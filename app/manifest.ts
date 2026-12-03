import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    background_color: "#f1f2ec",
    description:
      "Portfolio of Tejpal Aradhya CP, a full-stack developer working on web apps and applied AI.",
    display: "standalone",
    icons: [
      {
        sizes: "512x512",
        src: "/pfp.webp",
        type: "image/webp",
      },
    ],
    name: "Tejpal Aradhya CP — Full-Stack Developer",
    short_name: "Aradhya CP",
    start_url: "/",
    theme_color: "#1a7f37",
  };
}
