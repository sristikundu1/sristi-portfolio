import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Sristi Kundu — Frontend Developer",
    short_name: "Sristi Kundu",
    description: "Frontend-focused software engineer portfolio.",
    start_url: "/",
    display: "standalone",
    background_color: "#F7F7F4",
    theme_color: "#F7F7F4",
    icons: [{ src: "https://i.ibb.co/ChPFmzx/sleter.png", sizes: "any", type: "image/png" }],
  };
}
