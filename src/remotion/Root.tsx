// Entrada para renderizar os vídeos em MP4: npm run video
import React from "react";
import { Composition, registerRoot, staticFile } from "remotion";
import { loadFont as loadDisplay } from "@remotion/google-fonts/PlusJakartaSans";
import { loadFont as loadSans } from "@remotion/google-fonts/Inter";
import { loadFont as loadMono } from "@remotion/google-fonts/JetBrainsMono";
import { Documentary, DOCUMENTARY } from "./Documentary";
import { Backstage, backstageMeta } from "./Backstage";
import { BACKSTAGE } from "../content/profile";

loadDisplay("normal", { weights: ["500", "600"], subsets: ["latin"] });
loadSans("normal", { weights: ["400", "600", "700", "800"], subsets: ["latin"] });
loadMono("normal", { weights: ["400", "500"], subsets: ["latin"] });

const Root: React.FC = () => (
  <>
    <Composition id="Documentario" component={Documentary} {...DOCUMENTARY} defaultProps={{ lang: "pt" as const, photoSrc: staticFile("caio.jpg") }} />
    {BACKSTAGE.map((b) => (
      <Composition key={b.slug} id={`Bastidores-${b.slug}`} component={Backstage} {...backstageMeta(b.slug)} defaultProps={{ slug: b.slug, lang: "pt" as const }} />
    ))}
  </>
);
registerRoot(Root);
