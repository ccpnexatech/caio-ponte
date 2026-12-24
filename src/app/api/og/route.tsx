import { ImageResponse } from "next/og";
import type { NextRequest } from "next/server";

export const runtime = "edge";

/** Imagem que aparece quando alguém compartilha um link do site. */
export async function GET(request: NextRequest) {
  const title = (new URL(request.url).searchParams.get("title") ?? "Caio César Ponte").slice(0, 120);
  return new ImageResponse(
    (
      <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: "100%", height: "100%", background: "#6b61c2", color: "#fff", padding: "80px" }}>
        <div style={{ display: "flex", width: "96px", height: "12px", borderRadius: "6px", background: "#f2a979" }} />
        <div style={{ display: "flex", fontSize: title.length > 60 ? "56px" : "72px", fontWeight: 700, lineHeight: 1.12, letterSpacing: "-0.02em", maxWidth: "980px" }}>{title}</div>
        <div style={{ display: "flex", fontSize: "28px" }}>Caio César Ponte · Full-stack, front-end e mobile · Fortaleza</div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
