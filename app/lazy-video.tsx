"use client";

import { useEffect, useRef, useState } from "react";

type LazyVideoProps = {
  src: string;
  poster: string;
};

// Só monta o <video> (e baixa o poster) quando a seção está perto da tela.
// O arquivo de vídeo em si só é baixado quando a pessoa toca no play.
export function LazyVideo({ src, poster }: LazyVideoProps) {
  const holderRef = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    const holder = holderRef.current;
    if (!holder) return;
    if (typeof IntersectionObserver === "undefined") {
      setNear(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setNear(true);
          observer.disconnect();
        }
      },
      { rootMargin: "400px 0px" },
    );
    observer.observe(holder);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={holderRef} className="lazy-video-holder">
      {near ? (
        <video controls playsInline preload="none" poster={poster}>
          <source src={src} type="video/mp4" />
        </video>
      ) : null}
    </div>
  );
}
