import React from "react";
import { K, SANS } from "./tokens";
import { KT } from "./i18n";
import type { Lang } from "../../content/profile";

// Tela ilustrativa do app white-label: o código e as telas da empresa são privados.
// Sem depender do Remotion, para o site usar fora dos vídeos.

const Bar: React.FC<{ w: string | number; h?: number; c?: string; r?: number; style?: React.CSSProperties }> = ({ w, h = 10, c = "#00000014", r = 6, style }) => (
  <div style={{ width: w, height: h, background: c, borderRadius: r, ...style }} />
);

/** App white-label: a marca muda por cliente (brand). */
export const AppScreen: React.FC<{ brand: string; step: number; lang?: Lang }> = ({ brand, step, lang = "pt" }) => {
  const t = KT[lang];
  const screens = [
    // 0 — início
    <div key="home" style={{ display: "flex", flexDirection: "column", gap: 14 }}>
      <div style={{ height: 150, borderRadius: 18, background: `linear-gradient(135deg, ${brand}, ${brand}AA)`, padding: 16, color: "#fff", display: "flex", flexDirection: "column", justifyContent: "flex-end" }}>
        <div style={{ fontSize: 12, opacity: 0.85 }}>{t.nextEvent}</div>
        <div style={{ fontSize: 20, fontWeight: 800 }}>{t.event}</div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
        {t.tiles.map((tile) => (
          <div key={tile} style={{ height: 70, borderRadius: 14, background: "#fff", border: `1px solid ${K.line}`, padding: 10, fontSize: 13, fontWeight: 700, color: K.ink }}>
            <div style={{ width: 22, height: 22, borderRadius: 7, background: `${brand}22`, marginBottom: 8 }} />{tile}
          </div>
        ))}
      </div>
    </div>,
    // 1 — carregando (estado tratado)
    <div key="load" style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      {[0, 1, 2, 3].map((i) => (
        <div key={i} style={{ display: "flex", gap: 10, alignItems: "center", padding: 10, borderRadius: 14, background: "#fff", border: `1px solid ${K.line}` }}>
          <Bar w={44} h={44} r={10} c="#0000000F" />
          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 7 }}><Bar w="80%" /><Bar w="50%" h={8} /></div>
        </div>
      ))}
    </div>,
    // 2 — erro (estado tratado)
    <div key="err" style={{ height: 300, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 10, textAlign: "center", color: K.ink }}>
      <div style={{ width: 54, height: 54, borderRadius: 99, background: `${K.accent}1F`, color: K.accent, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 26, fontWeight: 800 }}>!</div>
      <div style={{ fontWeight: 800, fontSize: 17 }}>{t.offline}</div>
      <div style={{ fontSize: 13, color: K.muted, maxWidth: 200 }}>{t.offlineSub}</div>
      <div style={{ marginTop: 6, padding: "8px 16px", borderRadius: 99, background: brand, color: "#fff", fontSize: 13, fontWeight: 700 }}>{t.retry}</div>
    </div>,
  ];
  return (
    <div style={{ position: "absolute", inset: 0, background: K.paper, fontFamily: SANS, padding: "54px 16px 16px" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 16 }}>
        <div style={{ width: 30, height: 30, borderRadius: 9, background: brand }} />
        <div style={{ fontWeight: 800, fontSize: 15, color: K.ink }}>{t.org}</div>
      </div>
      {screens[step % screens.length]}
    </div>
  );
};

