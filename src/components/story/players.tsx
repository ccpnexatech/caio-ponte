"use client";

import { useEffect, useRef, useState } from "react";
import { useLocale } from "next-intl";
import { Player, type PlayerRef } from "@remotion/player";
import { Volume2, VolumeX } from "lucide-react";
import { Documentary, DOCUMENTARY } from "@/remotion/Documentary";
import { Backstage, backstageMeta } from "@/remotion/Backstage";
import { usePrefs } from "@/components/a11y/prefs";
import type { Lang } from "@/content/profile";

const style = { width: "100%", aspectRatio: "16 / 9" } as const;

/** O vídeo pausa fora da tela ou com a aba em segundo plano, e volta se estava tocando. */
function useManagedPlayer(player: React.RefObject<PlayerRef | null>, autoPlay: boolean) {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const p = player.current;
    if (!p || !box.current) return;
    let wantsPlay = autoPlay;
    let visible = false;
    const sync = () => {
      if (visible && !document.hidden) { if (wantsPlay) p.play(); }
      else if (p.isPlaying()) { p.pause(); }
    };
    const onPlay = () => { wantsPlay = true; };
    const onPause = () => { if (visible && !document.hidden) wantsPlay = false; };
    const io = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); }, { threshold: 0.35 });
    p.addEventListener("play", onPlay);
    p.addEventListener("pause", onPause);
    document.addEventListener("visibilitychange", sync);
    io.observe(box.current);
    return () => {
      io.disconnect();
      p.removeEventListener("play", onPlay);
      p.removeEventListener("pause", onPause);
      document.removeEventListener("visibilitychange", sync);
    };
  }, [player, autoPlay]);
  return box;
}

const T = {
  pt: { on: "Ouvir com som", off: "Desativar som", hint: "O vídeo começa sem som. Ative para ouvir os efeitos sincronizados com a animação." },
  en: { on: "Play with sound", off: "Mute", hint: "The video starts muted. Turn sound on to hear effects synced to the animation." },
};

/** Botão de som: ao ativar, o vídeo recomeça do início com áudio (gesto do usuário libera o som no navegador). */
function SoundButton({ playerRef }: { playerRef: React.RefObject<PlayerRef | null> }) {
  const t = T[useLocale() === "en" ? "en" : "pt"];
  const [muted, setMuted] = useState(true);
  useEffect(() => {
    const p = playerRef.current;
    if (!p) return;
    const sync = () => setMuted(p.isMuted());
    p.addEventListener("mutechange", sync);
    return () => p.removeEventListener("mutechange", sync);
  }, [playerRef]);
  const toggle = () => {
    const p = playerRef.current;
    if (!p) return;
    if (p.isMuted()) {
      p.unmute();
      p.setVolume(1);
      p.seekTo(0);
      p.play();
    } else {
      p.mute();
    }
  };
  return (
    <div className="mt-3 flex flex-wrap items-center gap-3">
      <button type="button" onClick={toggle} aria-pressed={!muted}
        className="btn-quiet">
        {muted ? <Volume2 size={16} aria-hidden /> : <VolumeX size={16} aria-hidden />}
        {muted ? t.on : t.off}
      </button>
      <span className="text-sm text-muted">{t.hint}</span>
    </div>
  );
}

export function DocumentaryPlayer({ lang, label }: { lang: Lang; label: string }) {
  const { reducedMotion } = usePrefs();
  const ref = useRef<PlayerRef>(null);
  const box = useManagedPlayer(ref, !reducedMotion);
  return (
    <div role="region" aria-label={label}>
      <div ref={box} className="overflow-hidden rounded-panel">
        <Player
          ref={ref}
          component={Documentary}
          inputProps={{ lang, photoSrc: "/caio.jpg" }}
          durationInFrames={DOCUMENTARY.durationInFrames}
          fps={DOCUMENTARY.fps}
          compositionWidth={DOCUMENTARY.width}
          compositionHeight={DOCUMENTARY.height}
          style={style}
          controls
          loop
          initiallyMuted
          autoPlay={!reducedMotion}
          initialFrame={reducedMotion ? 60 : 0}
          clickToPlay
          spaceKeyToPlayOrPause={false} // senão o player rouba o foco do teclado a cada play/pause
          acknowledgeRemotionLicense
        />
      </div>
      <SoundButton playerRef={ref} />
    </div>
  );
}

export function BackstagePlayer({ slug, lang, label }: { slug: string; lang: Lang; label: string }) {
  const { reducedMotion } = usePrefs();
  const ref = useRef<PlayerRef>(null);
  const meta = backstageMeta(slug);
  const box = useManagedPlayer(ref, !reducedMotion);
  return (
    <div role="region" aria-label={label}>
      <div ref={box} className="overflow-hidden rounded-panel">
        <Player
          ref={ref}
          component={Backstage}
          inputProps={{ slug, lang }}
          durationInFrames={meta.durationInFrames}
          fps={meta.fps}
          compositionWidth={meta.width}
          compositionHeight={meta.height}
          style={style}
          controls
          loop
          initiallyMuted
          autoPlay={!reducedMotion}
          initialFrame={reducedMotion ? meta.durationInFrames - 60 : 0}
          clickToPlay
          spaceKeyToPlayOrPause={false}
          acknowledgeRemotionLicense
        />
      </div>
      <SoundButton playerRef={ref} />
    </div>
  );
}
