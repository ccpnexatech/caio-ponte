import React from "react";
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { K, MONO, SANS } from "./tokens";
import { clamp, ease } from "./motion";

/* ---------- Capturas reais (projetos com app aberto) ---------- */

/** Capturas do emulador, uma por passo; o texto alternativo fica no player da página. */
export const ShotScreen: React.FC<{ shots: string[]; step: number }> = ({ shots, step }) => (
  <div style={{ position: "absolute", inset: 0, background: "#fff" }}>
    <Img src={staticFile(shots[step % shots.length])} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top" }} />
  </div>
);

/** Resposta de exemplo do contrato OpenAPI do FIDC: os títulos recusados e o motivo de cada um. */
export const JsonScreen: React.FC = () => (
  <div style={{ position: "absolute", inset: 0, background: K.stage, fontFamily: MONO, color: K.stageInk, padding: 24, fontSize: 15, lineHeight: 1.6, whiteSpace: "pre" }}>
    <span style={{ color: "#8180A0" }}>GET /remessas/{"{id}"}/rejeicoes</span>{"\n"}
    {`{ "items": [
  { "position": 2,
    "externalId": "CH-2026-0001",
    "reasons": [{ "rule": "RN-01",
      "message": "O tipo CHECK não é
        aceito pelo fundo." }] },
  { "position": 3,
    "externalId": "DM-2026-0420",
    "reasons": [{ "rule": "RN-02" },
                { "rule": "RN-04" }] }
] }`}
  </div>
);

/* ---------- Molduras ---------- */

export const Phone: React.FC<{ children: React.ReactNode; scale?: number; tilt?: number }> = ({ children, scale = 1, tilt = 0 }) => (
  <div style={{ width: 300 * scale, height: 620 * scale, borderRadius: 48 * scale, background: "#100E22", padding: 10 * scale, boxShadow: "0 50px 90px -30px rgba(16,14,34,.55)", transform: `rotate(${tilt}deg)` }}>
    <div style={{ position: "relative", width: "100%", height: "100%", borderRadius: 38 * scale, overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, transform: `scale(${scale})`, transformOrigin: "top left", width: `${100 / scale}%`, height: `${100 / scale}%` }}>{children}</div>
      <div style={{ position: "absolute", top: 10 * scale, left: "50%", transform: "translateX(-50%)", width: 90 * scale, height: 26 * scale, borderRadius: 99, background: "#100E22" }} />
    </div>
  </div>
);

export const Browser: React.FC<{ children: React.ReactNode; url: string; width?: number; height?: number }> = ({ children, url, width = 820, height = 470 }) => (
  <div style={{ width, height, borderRadius: 16, overflow: "hidden", background: "#fff", border: `1px solid ${K.line}`, boxShadow: "0 50px 90px -40px rgba(16,14,34,.5)" }}>
    <div style={{ height: 40, display: "flex", alignItems: "center", gap: 8, padding: "0 14px", background: "#E7E9FB", borderBottom: `1px solid ${K.line}` }}>
      {[0, 1, 2].map((c) => <span key={c} style={{ width: 11, height: 11, borderRadius: 9, background: K.line }} />)}
      <div style={{ marginLeft: 12, flex: 1, height: 24, borderRadius: 8, background: "#fff", fontFamily: MONO, fontSize: 12, color: K.muted, display: "flex", alignItems: "center", padding: "0 10px" }}>{url}</div>
    </div>
    <div style={{ position: "relative", height: height - 40 }}>{children}</div>
  </div>
);

/** Device que entra subindo com mola. */
export const Rise: React.FC<{ at?: number; children: React.ReactNode }> = ({ at = 0, children }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: f - at, fps, config: { damping: 18, mass: 0.9 } });
  return <div style={{ transform: `translateY(${(1 - s) * 160}px)`, opacity: s }}>{children}</div>;
};

/* ---------- Anotação: ponto + linha + rótulo ---------- */
export const Callout: React.FC<{ at: number; x: number; y: number; dx: number; label: string; color?: string }> = ({ at, x, y, dx, label, color = K.accent }) => {
  const f = useCurrentFrame();
  const t = interpolate(f, [at, at + 16], [0, 1], { ...clamp, easing: ease });
  const tl = interpolate(f, [at + 10, at + 24], [0, 1], clamp);
  const left = dx < 0;
  return (
    <div style={{ position: "absolute", left: x, top: y, pointerEvents: "none" }}>
      <div style={{ position: "absolute", left: -8, top: -8, width: 16, height: 16, borderRadius: 99, border: `3px solid ${color}`, background: "#fff", transform: `scale(${t})` }} />
      <div style={{ position: "absolute", top: -1, left: left ? dx * t : 0, width: Math.abs(dx) * t, height: 2, background: color }} />
      <div style={{ position: "absolute", top: -16, [left ? "right" : "left"]: left ? -dx + 12 : dx + 12, whiteSpace: "nowrap", opacity: tl, transform: `translateX(${(1 - tl) * (left ? 10 : -10)}px)`, fontFamily: SANS, fontSize: 17, fontWeight: 700, color: K.ink, background: "#fff", border: `1.5px solid ${color}`, borderRadius: 99, padding: "5px 12px" }}>{label}</div>
    </div>
  );
};
