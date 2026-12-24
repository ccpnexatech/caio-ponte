import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Caio César Ponte, portfólio",
    short_name: "Caio Ponte",
    description: "Desenvolvedor full-stack, especialista em front-end e mobile.",
    start_url: "/pt-BR",
    display: "standalone",
    background_color: "#f6f6fd",
    theme_color: "#6b61c2",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml", purpose: "any" }],
  };
}
