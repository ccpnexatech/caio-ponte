import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { K, MONO } from "./tokens";
import { highlight } from "../../lib/highlight";
import { clamp } from "./motion";

/** Cartão de código que digita linha a linha e destaca uma linha-chave. */
export const CodeCard: React.FC<{ file: string; src: string; at?: number; focusLine?: number; fontSize?: number; maxLines?: number }> = ({ file, src, at = 0, focusLine, fontSize = 20, maxLines = 14 }) => {
  const f = useCurrentFrame();
  const lines = src.split("\n").slice(0, maxLines);
  const shown = interpolate(f, [at, at + lines.length * 3], [0, lines.length], clamp);
  return (
    <div style={{ background: K.stage, color: K.stageInk, borderRadius: 18, overflow: "hidden", boxShadow: "0 40px 80px -30px rgba(0,0,0,.45)", fontFamily: MONO }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "12px 18px", borderBottom: "1px solid #2A2650", fontSize: 14, color: K.stageMuted }}>
        <span >{file}</span>
      </div>
      <div style={{ padding: "18px 0", fontSize, lineHeight: 1.55 }}>
        {lines.map((l, i) => {
          const vis = Math.min(1, Math.max(0, shown - i));
          const focus = focusLine === i;
          return (
            <div key={i} style={{ display: "flex", opacity: vis, background: focus ? "rgba(242,169,121,.14)" : "transparent", borderLeft: `3px solid ${focus ? K.glow : "transparent"}`, padding: "0 22px 0 16px", whiteSpace: "pre" }}>
              <span style={{ width: 34, color: "#8180A0", textAlign: "right", marginRight: 18 }}>{i + 1}</span>
              <span>{highlight(l)}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
