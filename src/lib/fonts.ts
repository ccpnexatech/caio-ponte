import localFont from "next/font/local";

// Fontes dentro do projeto (@fontsource): o build não depende da rede e nenhum pedido vai ao Google.
export const fontSans = localFont({ src: "../../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2", variable: "--font-sans", weight: "100 900", display: "swap" });
export const fontDisplay = localFont({ src: "../../node_modules/@fontsource-variable/plus-jakarta-sans/files/plus-jakarta-sans-latin-wght-normal.woff2", variable: "--font-display", weight: "200 800", display: "swap" });
// Só para código e para a opção de alta legibilidade: baixam quando aparecem.
export const fontMono = localFont({ src: "../../node_modules/@fontsource/jetbrains-mono/files/jetbrains-mono-latin-400-normal.woff2", variable: "--font-mono", weight: "400", display: "swap", preload: false });
export const fontLegible = localFont({
  src: [
    { path: "../../node_modules/@fontsource/atkinson-hyperlegible/files/atkinson-hyperlegible-latin-400-normal.woff2", weight: "400" },
    { path: "../../node_modules/@fontsource/atkinson-hyperlegible/files/atkinson-hyperlegible-latin-700-normal.woff2", weight: "700" },
  ],
  variable: "--font-legible", display: "swap", preload: false,
});
