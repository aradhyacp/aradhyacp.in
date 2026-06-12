import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    background_color: "#f1f2ec",
    description:
      "Full Stack Developer & Builder shipping AI-integrated applications, developer tools, and open source.",
    display: "standalone",
    icons: [
      {
        sizes: "512x512",
        src: "/pfp.webp",
        type: "image/webp",
      },
    ],
    name: "Tejpal Aradhya CP | Full Stack Developer",
    short_name: "Aradhya CP",
    start_url: "/",
    theme_color: "#1a7f37",
  };
}
