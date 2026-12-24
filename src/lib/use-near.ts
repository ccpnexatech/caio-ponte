"use client";

import { useEffect, useRef, useState } from "react";

/** Avisa quando o elemento está perto de aparecer. Serve para adiar o que é pesado. */
export function useNear<T extends HTMLElement>(margin = "200px") {
  const place = useRef<T>(null);
  const [near, setNear] = useState(false);
  useEffect(() => {
    if (!place.current) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setNear(true);
      observer.disconnect();
    }, { rootMargin: margin });
    observer.observe(place.current);
    return () => observer.disconnect();
  }, [margin]);
  return { place, near, show: () => setNear(true) };
}
